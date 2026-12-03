import { User } from '../data/policies';

export interface TicketDraft {
  draftId: string;
  sourceQuestion: string;
  title: string;
  description: string;
  department: string;
}

export interface HelpdeskTicket {
  ticketId: string;
  draftId: string;
  title: string;
  description: string;
  requesterEmail: string;
  requesterDepartment: string;
  status: 'Open';
  createdAt: string;
}

function summarizeTopic(rawTopic: string): string {
  const cleaned = rawTopic.trim().replace(/\?+$/, '');
  if (!cleaned) {
    return 'General policy clarification request';
  }
  const truncated = cleaned.length > 64 ? `${cleaned.slice(0, 61)}...` : cleaned;
  return truncated.charAt(0).toUpperCase() + truncated.slice(1);
}

export function createAssistantTicketDraft(topic: string, user: User): TicketDraft {
  const cleanTopic = topic.trim() || 'Clarification on company policy not listed in PolicyDesk';
  const draftId = `draft-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const title = `Policy inquiry: ${summarizeTopic(cleanTopic)}`;
  const description = [
    `Requester: ${user.email} (${user.department})`,
    `Question / Request: "${cleanTopic}"`,
    '',
    'Reason: No matching guidance was found in the employee’s accessible policy documents. Requesting People Operations / Helpdesk clarification.',
  ].join('\n');

  return {
    draftId,
    sourceQuestion: cleanTopic,
    title,
    description,
    department: user.department,
  };
}
