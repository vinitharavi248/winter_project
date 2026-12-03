import React, { useState } from 'react';
import { HelpdeskTicket, TicketDraft } from '../lib/helpdeskDraft';

interface HelpdeskTabProps {
  draftTopicInput: string;
  onDraftTopicInputChange: (value: string) => void;
  onGenerateDraft: (topic?: string) => void;
  currentDraft: TicketDraft;
  onUpdateDraftFields: (fields: Partial<Pick<TicketDraft, 'title' | 'description'>>) => void;
  isCurrentDraftConfirmed: boolean;
  onConfirmDraft: () => void;
  onStartNewDraft: () => void;
  tickets: HelpdeskTicket[];
}

export function HelpdeskTab({
  draftTopicInput,
  onDraftTopicInputChange,
  onGenerateDraft,
  currentDraft,
  onUpdateDraftFields,
  isCurrentDraftConfirmed,
  onConfirmDraft,
  onStartNewDraft,
  tickets,
}: HelpdeskTabProps) {
  const [confirmNotice, setConfirmNotice] = useState<string | null>(null);

  const handleTopicSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmNotice(null);
    onGenerateDraft();
  };

  const handleConfirmClick = () => {
    if (isCurrentDraftConfirmed) {
      return;
    }
    onConfirmDraft();
    setConfirmNotice('Ticket confirmed and created. Clicking Confirm again will not create a duplicate.');
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Request topic input */}
      <section
        aria-labelledby="helpdesk-input-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <h2
          id="helpdesk-input-heading"
          className="text-base font-semibold text-[#182228] mb-3"
        >
          Ask Helpdesk to draft a ticket
        </h2>
        <form onSubmit={handleTopicSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="helpdesk-topic"
              className="block text-sm font-medium text-[#182228] mb-1.5"
            >
              Issue or policy question
            </label>
            <div className="flex flex-col sm:flex-row gap-2.5">
              <input
                id="helpdesk-topic"
                type="text"
                value={draftTopicInput}
                onChange={(e) => onDraftTopicInputChange(e.target.value)}
                placeholder="Describe what you need help with..."
                className="flex-1 min-w-0 px-3 py-2 text-sm text-[#182228] bg-white border border-[#c6d0d6] rounded focus:outline-none focus:ring-2 focus:ring-[#0b5470]/25 focus:border-[#0b5470]"
              />
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-[#0b5470] bg-white border border-[#0b5470] hover:bg-[#f3f5f6] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Draft ticket
              </button>
            </div>
          </div>
          <p className="text-xs text-[#687780]">
            The assistant prepares a draft below. Nothing is created until you click Confirm.
          </p>
        </form>
      </section>

      {/* Card 2: Assistant ticket draft (FR-04) */}
      <section
        aria-labelledby="helpdesk-draft-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2
            id="helpdesk-draft-heading"
            className="text-base font-semibold text-[#182228]"
          >
            Ticket draft
          </h2>
          <span className="text-xs text-[#687780]">
            {isCurrentDraftConfirmed ? 'Confirmed' : 'Not yet created'}
          </span>
        </div>

        <div className="space-y-3">
          <div>
            <label
              htmlFor="draft-title"
              className="block text-sm font-medium text-[#182228] mb-1"
            >
              Title
            </label>
            <input
              id="draft-title"
              type="text"
              value={currentDraft.title}
              disabled={isCurrentDraftConfirmed}
              onChange={(e) => onUpdateDraftFields({ title: e.target.value })}
              className="w-full px-3 py-2 text-sm text-[#182228] bg-white border border-[#c6d0d6] rounded disabled:bg-[#f7f9fa] disabled:text-[#4e5d66] focus:outline-none focus:ring-2 focus:ring-[#0b5470]/25 focus:border-[#0b5470]"
            />
          </div>

          <div>
            <label
              htmlFor="draft-description"
              className="block text-sm font-medium text-[#182228] mb-1"
            >
              Description
            </label>
            <textarea
              id="draft-description"
              rows={4}
              value={currentDraft.description}
              disabled={isCurrentDraftConfirmed}
              onChange={(e) => onUpdateDraftFields({ description: e.target.value })}
              className="w-full px-3 py-2 text-sm text-[#182228] bg-white border border-[#c6d0d6] rounded disabled:bg-[#f7f9fa] disabled:text-[#4e5d66] focus:outline-none focus:ring-2 focus:ring-[#0b5470]/25 focus:border-[#0b5470]"
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isCurrentDraftConfirmed}
              onClick={handleConfirmClick}
              className={`px-5 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                isCurrentDraftConfirmed
                  ? 'bg-[#e6ecef] text-[#4e5d66] border border-[#c6d0d6] cursor-not-allowed'
                  : 'bg-[#0b5470] hover:bg-[#084359] text-white cursor-pointer'
              }`}
            >
              {isCurrentDraftConfirmed ? 'Confirmed' : 'Confirm'}
            </button>

            {isCurrentDraftConfirmed && (
              <button
                type="button"
                onClick={() => {
                  setConfirmNotice(null);
                  onStartNewDraft();
                }}
                className="px-4 py-2 text-sm font-medium text-[#0b5470] bg-white border border-[#c6d0d6] hover:bg-[#f3f5f6] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Draft another ticket
              </button>
            )}

            {confirmNotice && isCurrentDraftConfirmed && (
              <span className="text-xs text-[#166534]">{confirmNotice}</span>
            )}
          </div>
        </div>
      </section>

      {/* Card 3: Submitted tickets */}
      <section
        aria-labelledby="submitted-tickets-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2
            id="submitted-tickets-heading"
            className="text-base font-semibold text-[#182228]"
          >
            Submitted tickets
          </h2>
          <span className="text-xs font-mono-tabular text-[#687780]">
            {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
          </span>
        </div>

        {tickets.length === 0 ? (
          <p className="text-sm text-[#687780]">
            No tickets created yet. Review the draft above and click Confirm to create one.
          </p>
        ) : (
          <ul className="divide-y divide-[#edf1f3]">
            {tickets.map((ticket) => (
              <li key={ticket.ticketId} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-[#182228]">
                    {ticket.title}
                  </p>
                  <div className="text-xs text-[#687780] font-mono-tabular">
                    <span>{ticket.ticketId}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{ticket.status}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{ticket.createdAt}</span>
                  </div>
                </div>
                <p className="text-sm text-[#4e5d66] whitespace-pre-line">
                  {ticket.description}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
