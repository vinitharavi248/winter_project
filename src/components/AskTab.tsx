import React from 'react';
import { PolicyQueryResult } from '../lib/policyEngine';

export interface QueryHistoryItem {
  id: string;
  question: string;
  result: PolicyQueryResult;
  feedback: 'yes' | 'no' | null;
  timestamp: string;
}

interface AskTabProps {
  questionInput: string;
  onQuestionInputChange: (value: string) => void;
  onSubmitQuestion: (questionText?: string) => void;
  activeHistoryItem: QueryHistoryItem | null;
  onFeedback: (itemId: string, value: 'yes' | 'no') => void;
  onRaiseTicketFromQuestion: (question: string) => void;
}

const SAMPLE_QUESTIONS = [
  { label: 'Annual leave', query: 'How many days of annual leave do I get?' },
  { label: 'Remote work', query: 'What is the policy on remote work and working hours?' },
  { label: 'Salary bands', query: 'What are the salary bands for Level 4?' },
  { label: 'Gym membership', query: 'Does the company reimburse gym memberships?' },
];

export function AskTab({
  questionInput,
  onQuestionInputChange,
  onSubmitQuestion,
  activeHistoryItem,
  onFeedback,
  onRaiseTicketFromQuestion,
}: AskTabProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitQuestion();
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Ask about company policy */}
      <section
        aria-labelledby="ask-card-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <h2
          id="ask-card-heading"
          className="text-base font-semibold text-[#182228] mb-4"
        >
          Ask about company policy
        </h2>

        <form onSubmit={handleFormSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="policy-question"
              className="block text-sm font-medium text-[#182228] mb-1.5"
            >
              Your question
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="policy-question"
                type="text"
                value={questionInput}
                onChange={(e) => onQuestionInputChange(e.target.value)}
                placeholder="Type a policy question..."
                className="flex-1 min-w-0 px-3 py-2 text-sm text-[#182228] bg-white border border-[#c6d0d6] rounded focus:outline-none focus:ring-2 focus:ring-[#0b5470]/25 focus:border-[#0b5470]"
              />
              <button
                type="submit"
                className="px-5 py-2 text-sm font-medium text-white bg-[#0b5470] hover:bg-[#084359] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b5470]"
              >
                Ask
              </button>
            </div>
          </div>

          <p className="text-xs text-[#687780] leading-relaxed">
            Answers are written by software from your documents and can be wrong. Check the source before acting. Do not type personal details.
          </p>
        </form>

        <div className="mt-4 pt-3 border-t border-[#edf1f3] flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#687780]">
          <span>Examples:</span>
          {SAMPLE_QUESTIONS.map((item, index) => (
            <React.Fragment key={item.label}>
              {index > 0 && <span aria-hidden="true">·</span>}
              <button
                type="button"
                onClick={() => {
                  onQuestionInputChange(item.query);
                  onSubmitQuestion(item.query);
                }}
                className="text-[#0b5470] hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                {item.label}
              </button>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Card 2: Answer (shown after clicking Ask) */}
      {activeHistoryItem && (
        <section
          aria-labelledby="answer-card-heading"
          className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
        >
          <h2
            id="answer-card-heading"
            className="text-base font-semibold text-[#182228] mb-3"
          >
            Answer
          </h2>

          {activeHistoryItem.result.status === 'answered' && (
            <div className="space-y-5">
              <p className="text-[15px] text-[#182228] leading-relaxed">
                {activeHistoryItem.result.answerText}
              </p>

              <div>
                <h3 className="text-sm font-semibold text-[#182228] mb-1.5">
                  Sources
                </h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[#4e5d66]">
                  {activeHistoryItem.result.sources.map((source) => (
                    <li key={`${source.docId}-${source.index}`}>
                      [{source.index}] {source.docTitle}: {source.sectionTitle}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#edf1f3] flex flex-wrap items-center gap-3">
                <span className="text-sm text-[#4e5d66]">Was this useful?</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onFeedback(activeHistoryItem.id, 'yes')}
                    aria-pressed={activeHistoryItem.feedback === 'yes'}
                    className={`px-3.5 py-1.5 text-sm font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeHistoryItem.feedback === 'yes'
                        ? 'bg-[#0b5470] text-white border-[#0b5470]'
                        : 'bg-white text-[#182228] border-[#c6d0d6] hover:bg-[#f3f5f6]'
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => onFeedback(activeHistoryItem.id, 'no')}
                    aria-pressed={activeHistoryItem.feedback === 'no'}
                    className={`px-3.5 py-1.5 text-sm font-medium rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeHistoryItem.feedback === 'no'
                        ? 'bg-[#0b5470] text-white border-[#0b5470]'
                        : 'bg-white text-[#182228] border-[#c6d0d6] hover:bg-[#f3f5f6]'
                    }`}
                  >
                    No
                  </button>
                </div>
                {activeHistoryItem.feedback && (
                  <span className="text-xs text-[#4e5d66]">
                    Feedback saved ({activeHistoryItem.feedback === 'yes' ? 'Yes' : 'No'}).
                  </span>
                )}
              </div>
            </div>
          )}

          {activeHistoryItem.result.status === 'restricted' && (
            <div className="space-y-3">
              <p className="text-[15px] text-[#182228] leading-relaxed">
                {activeHistoryItem.result.answerText}
              </p>
              <p className="text-xs text-[#687780]">
                Access restricted · No document contents are displayed.
              </p>
            </div>
          )}

          {activeHistoryItem.result.status === 'not_found' && (
            <div className="space-y-4">
              <p className="text-[15px] font-medium text-[#182228]">
                Not found in the policy documents
              </p>
              <p className="text-sm text-[#4e5d66]">
                No relevant guidance was found in the documents available to you. You can raise a helpdesk ticket to ask People Operations directly.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => onRaiseTicketFromQuestion(activeHistoryItem.question)}
                  className="px-4 py-2 text-sm font-medium text-white bg-[#0b5470] hover:bg-[#084359] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Raise a helpdesk ticket
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
