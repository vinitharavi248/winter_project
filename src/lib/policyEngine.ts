import { POLICY_DOCUMENTS, PolicyDocument, PolicySection, User } from '../data/policies';

export interface CitationSource {
  index: number;
  docId: string;
  docTitle: string;
  sectionTitle: string;
}

export interface PolicyQueryResult {
  status: 'answered' | 'restricted' | 'not_found';
  answerText: string;
  sources: CitationSource[];
  restrictedDepartment?: string;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'do', 'does', 'did',
  'i', 'me', 'my', 'we', 'our', 'you', 'your', 'it', 'its', 'to', 'of', 'in', 'on',
  'for', 'with', 'about', 'from', 'by', 'at', 'as', 'or', 'and', 'if', 'can', 'get',
  'what', 'which', 'who', 'when', 'where', 'why', 'how', 'many', 'much', 'any',
  'have', 'has', 'had', 'will', 'would', 'should', 'could', 'policy', 'company',
  'document', 'documents', 'tell', 'please', 'there',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

interface ScoredMatch {
  doc: PolicyDocument;
  section: PolicySection;
  score: number;
}

function scoreSection(queryLower: string, queryTokens: string[], doc: PolicyDocument, section: PolicySection): number {
  let score = 0;

  // Phrase matches carry strong signal
  for (const phrase of section.phrases) {
    if (queryLower.includes(phrase)) {
      score += 8;
    }
  }

  // Document or section title match
  const docTitleLower = doc.title.toLowerCase();
  const sectionTitleLower = section.sectionTitle.toLowerCase();
  if (queryLower.includes(docTitleLower)) {
    score += 4;
  }
  if (queryLower.includes(sectionTitleLower)) {
    score += 6;
  }

  // Token overlap against section keywords and summary
  const keywordSet = new Set(section.keywords);
  const titleTokens = new Set(tokenize(`${doc.title} ${section.sectionTitle}`));
  const summaryTokens = new Set(tokenize(section.summaryAnswer));

  for (const token of queryTokens) {
    if (keywordSet.has(token)) {
      score += 3;
    } else if (titleTokens.has(token)) {
      score += 2.5;
    } else if (summaryTokens.has(token)) {
      score += 1.5;
    }
  }

  return score;
}

function findMatches(query: string, docs: PolicyDocument[]): ScoredMatch[] {
  const queryLower = query.trim().toLowerCase();
  const queryTokens = tokenize(queryLower);

  if (!queryLower) {
    return [];
  }

  const matches: ScoredMatch[] = [];
  for (const doc of docs) {
    for (const section of doc.sections) {
      const score = scoreSection(queryLower, queryTokens, doc, section);
      if (score >= 4) {
        matches.push({ doc, section, score });
      }
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}

export function getAccessibleDocuments(user: User): PolicyDocument[] {
  return POLICY_DOCUMENTS.filter(
    (doc) => doc.visibility === 'general' || doc.department === user.department
  );
}

export function queryPolicies(question: string, user: User): PolicyQueryResult {
  const trimmed = question.trim();
  if (!trimmed) {
    return {
      status: 'not_found',
      answerText: 'Not found in the policy documents',
      sources: [],
    };
  }

  const accessibleDocs = getAccessibleDocuments(user);
  const restrictedDocs = POLICY_DOCUMENTS.filter(
    (doc) => doc.visibility === 'department' && doc.department !== user.department
  );

  const accessibleMatches = findMatches(trimmed, accessibleDocs);
  const restrictedMatches = findMatches(trimmed, restrictedDocs);

  const topAccessibleScore = accessibleMatches[0]?.score ?? 0;
  const topRestrictedScore = restrictedMatches[0]?.score ?? 0;

  // FR-02: If the query targets another department's restricted document, deny access and show nothing from it.
  if (topRestrictedScore > 0 && topRestrictedScore >= topAccessibleScore) {
    const dept = restrictedMatches[0].doc.department ?? 'another department';
    return {
      status: 'restricted',
      answerText: `You do not have access to this document. It is restricted to the ${dept} department, and your account (${user.department}) cannot view its contents.`,
      sources: [],
      restrictedDepartment: dept,
    };
  }

  // FR-03: If nothing relevant is found in accessible documents, do not call any AI model.
  if (accessibleMatches.length === 0) {
    return {
      status: 'not_found',
      answerText: 'Not found in the policy documents',
      sources: [],
    };
  }

  // FR-01: Grounded answer with document title and section citations [1], [2], etc.
  const topScore = accessibleMatches[0].score;
  const selectedMatches = accessibleMatches
    .filter((m, idx) => idx === 0 || (idx < 2 && m.score >= topScore * 0.7))
    .slice(0, 2);

  const sources: CitationSource[] = selectedMatches.map((m, idx) => ({
    index: idx + 1,
    docId: m.doc.id,
    docTitle: m.doc.title,
    sectionTitle: m.section.sectionTitle,
  }));

  const answerText = selectedMatches
    .map((m, idx) => `${m.section.summaryAnswer} [${idx + 1}]`)
    .join(' ');

  return {
    status: 'answered',
    answerText,
    sources,
  };
}
