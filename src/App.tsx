import { useState } from 'react';
import { SAMPLE_USERS, User } from './data/policies';
import { queryPolicies } from './lib/policyEngine';
import {
  createAssistantTicketDraft,
  HelpdeskTicket,
  TicketDraft,
} from './lib/helpdeskDraft';
import { AskTab, QueryHistoryItem } from './components/AskTab';
import { HelpdeskTab } from './components/HelpdeskTab';
import { MyDataTab } from './components/MyDataTab';
import { SignInView } from './components/SignInView';

type TabKey = 'ask' | 'helpdesk' | 'my-data';

const DEFAULT_QUESTION = 'How many days of annual leave do I get?';
const DEFAULT_HELPDESK_TOPIC = 'Can I expense a standing desk for home use?';

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(SAMPLE_USERS[0]);
  const [activeTab, setActiveTab] = useState<TabKey>('ask');

  // Ask tab state
  const [questionInput, setQuestionInput] = useState<string>(DEFAULT_QUESTION);
  const [activeAnswer, setActiveAnswer] = useState<QueryHistoryItem | null>(null);
  const [historyByUser, setHistoryByUser] = useState<Record<string, QueryHistoryItem[]>>({});

  // Helpdesk tab state
  const [draftTopicInput, setDraftTopicInput] = useState<string>(DEFAULT_HELPDESK_TOPIC);
  const [currentDraft, setCurrentDraft] = useState<TicketDraft>(() =>
    createAssistantTicketDraft(DEFAULT_HELPDESK_TOPIC, SAMPLE_USERS[0])
  );
  const [confirmedDraftIds, setConfirmedDraftIds] = useState<Set<string>>(() => new Set());
  const [ticketsByUser, setTicketsByUser] = useState<Record<string, HelpdeskTicket[]>>({});
  const [ticketCounter, setTicketCounter] = useState<number>(1001);

  const userHistory = currentUser ? historyByUser[currentUser.id] ?? [] : [];
  const userTickets = currentUser ? ticketsByUser[currentUser.id] ?? [] : [];

  const handleAskSubmit = (overrideQuestion?: string) => {
    if (!currentUser) return;
    const textToAsk = (overrideQuestion ?? questionInput).trim();
    const result = queryPolicies(textToAsk, currentUser);

    const newItem: QueryHistoryItem = {
      id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      question: textToAsk || '(empty question)',
      result,
      feedback: null,
      timestamp: formatTimeNow(),
    };

    setActiveAnswer(newItem);
    setHistoryByUser((prev) => ({
      ...prev,
      [currentUser.id]: [newItem, ...(prev[currentUser.id] ?? [])],
    }));
  };

  const handleFeedback = (itemId: string, value: 'yes' | 'no') => {
    if (!currentUser) return;

    setActiveAnswer((prev) =>
      prev && prev.id === itemId ? { ...prev, feedback: value } : prev
    );

    setHistoryByUser((prev) => ({
      ...prev,
      [currentUser.id]: (prev[currentUser.id] ?? []).map((item) =>
        item.id === itemId ? { ...item, feedback: value } : item
      ),
    }));
  };

  const handleRaiseTicketFromQuestion = (question: string) => {
    if (!currentUser) return;
    const topic = question.trim() || DEFAULT_HELPDESK_TOPIC;
    setDraftTopicInput(topic);
    setCurrentDraft(createAssistantTicketDraft(topic, currentUser));
    setActiveTab('helpdesk');
  };

  const handleGenerateDraft = (overrideTopic?: string) => {
    if (!currentUser) return;
    const topic = (overrideTopic ?? draftTopicInput).trim() || DEFAULT_HELPDESK_TOPIC;
    setCurrentDraft(createAssistantTicketDraft(topic, currentUser));
  };

  const handleUpdateDraftFields = (
    fields: Partial<Pick<TicketDraft, 'title' | 'description'>>
  ) => {
    if (confirmedDraftIds.has(currentDraft.draftId)) return;
    setCurrentDraft((prev) => ({ ...prev, ...fields }));
  };

  const handleConfirmDraft = () => {
    if (!currentUser) return;
    // FR-04: Clicking Confirm creates exactly one ticket; clicking again must not create a duplicate.
    if (confirmedDraftIds.has(currentDraft.draftId)) return;
    const existingTickets = ticketsByUser[currentUser.id] ?? [];
    if (existingTickets.some((t) => t.draftId === currentDraft.draftId)) return;

    const newTicket: HelpdeskTicket = {
      ticketId: `TKT-${ticketCounter}`,
      draftId: currentDraft.draftId,
      title: currentDraft.title.trim() || 'Policy clarification request',
      description: currentDraft.description.trim() || currentDraft.sourceQuestion,
      requesterEmail: currentUser.email,
      requesterDepartment: currentUser.department,
      status: 'Open',
      createdAt: formatTimeNow(),
    };

    setConfirmedDraftIds((prev) => {
      const next = new Set(prev);
      next.add(currentDraft.draftId);
      return next;
    });
    setTicketsByUser((prev) => ({
      ...prev,
      [currentUser.id]: [newTicket, ...(prev[currentUser.id] ?? [])],
    }));
    setTicketCounter((n) => n + 1);
  };

  const handleStartNewDraft = () => {
    if (!currentUser) return;
    setDraftTopicInput('');
    setCurrentDraft(createAssistantTicketDraft('', currentUser));
  };

  const handleClearHistory = () => {
    if (!currentUser) return;
    setHistoryByUser((prev) => ({ ...prev, [currentUser.id]: [] }));
    setActiveAnswer(null);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setActiveAnswer(null);
  };

  const handleSignIn = (user: User) => {
    setCurrentUser(user);
    setActiveTab('ask');
    setQuestionInput(DEFAULT_QUESTION);
    setActiveAnswer(null);
    setDraftTopicInput(DEFAULT_HELPDESK_TOPIC);
    setCurrentDraft(createAssistantTicketDraft(DEFAULT_HELPDESK_TOPIC, user));
  };

  const isCurrentDraftConfirmed = confirmedDraftIds.has(currentDraft.draftId);

  return (
    <div className="min-h-screen bg-[#f3f5f6] text-[#182228]">
      {/* Top Header Bar */}
      <header className="bg-[#0b5470] text-white">
        <div className="max-w-[700px] mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
          <span className="font-display text-lg font-semibold tracking-tight whitespace-nowrap shrink-0">
            PolicyDesk
          </span>

          {currentUser && (
            <div className="flex items-center gap-4 text-sm">
              <span className="text-white/95 whitespace-nowrap shrink-0">
                {currentUser.email} ({currentUser.roleLabel})
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="text-white underline underline-offset-2 hover:text-white/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[700px] mx-auto px-4 pb-10">
        {!currentUser ? (
          <div className="pt-6">
            <SignInView onSelectUser={handleSignIn} />
          </div>
        ) : (
          <>
            {/* Navigation Tabs */}
            <nav
              aria-label="Primary sections"
              className="border-b border-[#d8dfe3] flex items-center gap-6 pt-3 mb-5"
            >
              {(
                [
                  { key: 'ask', label: 'Ask' },
                  { key: 'helpdesk', label: 'Helpdesk' },
                  { key: 'my-data', label: 'My data' },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`pb-2.5 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 -mb-px ${
                      isActive
                        ? 'border-[#0b5470] text-[#0b5470] font-semibold'
                        : 'border-transparent text-[#4e5d66] hover:text-[#182228] font-medium'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {activeTab === 'ask' && (
              <AskTab
                questionInput={questionInput}
                onQuestionInputChange={setQuestionInput}
                onSubmitQuestion={handleAskSubmit}
                activeHistoryItem={activeAnswer}
                onFeedback={handleFeedback}
                onRaiseTicketFromQuestion={handleRaiseTicketFromQuestion}
              />
            )}

            {activeTab === 'helpdesk' && (
              <HelpdeskTab
                draftTopicInput={draftTopicInput}
                onDraftTopicInputChange={setDraftTopicInput}
                onGenerateDraft={handleGenerateDraft}
                currentDraft={currentDraft}
                onUpdateDraftFields={handleUpdateDraftFields}
                isCurrentDraftConfirmed={isCurrentDraftConfirmed}
                onConfirmDraft={handleConfirmDraft}
                onStartNewDraft={handleStartNewDraft}
                tickets={userTickets}
              />
            )}

            {activeTab === 'my-data' && (
              <MyDataTab
                user={currentUser}
                history={userHistory}
                tickets={userTickets}
                onClearHistory={handleClearHistory}
                onGoToHelpdesk={() => setActiveTab('helpdesk')}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
