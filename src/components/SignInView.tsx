import { SAMPLE_USERS, User } from '../data/policies';

interface SignInViewProps {
  onSelectUser: (user: User) => void;
}

export function SignInView({ onSelectUser }: SignInViewProps) {
  return (
    <section
      aria-labelledby="signin-heading"
      className="bg-white border border-[#d8dfe3] rounded-md p-5 sm:p-6"
    >
      <h2
        id="signin-heading"
        className="text-base font-semibold text-[#182228] mb-1.5"
      >
        Sign in to PolicyDesk
      </h2>
      <p className="text-sm text-[#4e5d66] mb-4">
        Choose a sample employee account to test department-based policy access.
      </p>

      <div className="divide-y divide-[#edf1f3] border border-[#d8dfe3] rounded">
        {SAMPLE_USERS.map((account) => (
          <div
            key={account.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div>
              <p className="text-sm font-semibold text-[#182228]">
                {account.name} · {account.email}
              </p>
              <p className="text-xs text-[#687780]">
                {account.department} department · {account.roleLabel}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectUser(account)}
              className="px-4 py-2 text-sm font-medium text-white bg-[#0b5470] hover:bg-[#084359] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign in
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
