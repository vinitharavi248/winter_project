import { User } from '../data/policies';
import { getAccessibleDocuments } from '../lib/policyEngine';
import { HelpdeskTicket } from '../lib/helpdeskDraft';
import { QueryHistoryItem } from './AskTab';

interface MyDataTabProps {
  user: User;
  history: QueryHistoryItem[];
  tickets: HelpdeskTicket[];
  onClearHistory: () => void;
  onGoToHelpdesk: () => void;
}

export function MyDataTab({
  user,
  history,
  tickets,
  onClearHistory,
  onGoToHelpdesk,
}: MyDataTabProps) {
  const accessibleDocs = getAccessibleDocuments(user);

  return (
    <div className="space-y-4">
      {/* Card 1: Profile & Access Scope */}
      <section
        aria-labelledby="mydata-profile-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <h2
          id="mydata-profile-heading"
          className="text-base font-semibold text-[#182228] mb-3"
        >
          Account &amp; document access
        </h2>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 text-sm mb-4">
          <div>
            <dt className="text-xs text-[#687780]">Signed-in account</dt>
            <dd className="font-medium text-[#182228]">{user.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#687780]">Department &amp; role</dt>
            <dd className="font-medium text-[#182228]">
              {user.department} · {user.roleLabel}
            </dd>
          </div>
        </dl>

        <div className="pt-3 border-t border-[#edf1f3]">
          <h3 className="text-sm font-medium text-[#182228] mb-1.5">
            Policy documents you can access
          </h3>
          <ul className="list-disc pl-5 space-y-1 text-sm text-[#4e5d66]">
            {accessibleDocs.map((doc) => (
              <li key={doc.id}>
                {doc.title}{' '}
                <span className="text-xs text-[#687780]">
                  ({doc.visibility === 'general' ? 'General' : `${doc.department} only`} · Updated {doc.updatedAt})
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2.5 text-xs text-[#687780]">
            Department-restricted documents belonging to other teams are hidden from your search results.
          </p>
        </div>
      </section>

      {/* Card 2: Question history & feedback */}
      <section
        aria-labelledby="mydata-history-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2
            id="mydata-history-heading"
            className="text-base font-semibold text-[#182228]"
          >
            Recent questions
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs font-medium text-[#0b5470] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Clear history
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-[#687780]">
            No questions asked in this session yet.
          </p>
        ) : (
          <ul className="divide-y divide-[#edf1f3]">
            {history.map((item) => {
              const statusLabel =
                item.result.status === 'answered'
                  ? 'Answered'
                  : item.result.status === 'restricted'
                  ? 'Access restricted'
                  : 'Not found';
              return (
                <li key={item.id} className="py-3 first:pt-0 last:pb-0 space-y-1">
                  <p className="text-sm font-medium text-[#182228]">
                    {item.question}
                  </p>
                  <div className="text-xs text-[#687780] font-mono-tabular">
                    <span>{statusLabel}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>
                      Useful: {item.feedback === 'yes' ? 'Yes' : item.feedback === 'no' ? 'No' : '—'}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{item.timestamp}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Card 3: Tickets created by current user */}
      <section
        aria-labelledby="mydata-tickets-heading"
        className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
      >
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2
            id="mydata-tickets-heading"
            className="text-base font-semibold text-[#182228]"
          >
            My helpdesk tickets
          </h2>
          <span className="text-xs font-mono-tabular text-[#687780]">
            {tickets.length} {tickets.length === 1 ? 'ticket' : 'tickets'}
          </span>
        </div>

        {tickets.length === 0 ? (
          <div className="space-y-2.5">
            <p className="text-sm text-[#687780]">
              You have not created any helpdesk tickets yet.
            </p>
            <button
              type="button"
              onClick={onGoToHelpdesk}
              className="text-sm font-medium text-[#0b5470] hover:underline cursor-pointer"
            >
              Open Helpdesk
            </button>
          </div>
        ) : (
          <ul className="divide-y divide-[#edf1f3]">
            {tickets.map((ticket) => (
              <li key={ticket.ticketId} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-[#182228]">
                    {ticket.title}
                  </span>
                  <span className="text-xs font-mono-tabular text-[#687780]">
                    {ticket.ticketId} · {ticket.status} · {ticket.createdAt}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
