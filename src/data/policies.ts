export type Department = 'Engineering' | 'HR';

export interface User {
  id: string;
  name: string;
  email: string;
  roleLabel: 'employee' | 'hr';
  department: Department;
}

export interface PolicySection {
  id: string;
  sectionTitle: string;
  summaryAnswer: string;
  details: string;
  keywords: string[];
  phrases: string[];
}

export interface PolicyDocument {
  id: string;
  title: string;
  visibility: 'general' | 'department';
  department: Department | null;
  updatedAt: string;
  sections: PolicySection[];
}

export const SAMPLE_USERS: User[] = [
  {
    id: 'asha',
    name: 'Asha',
    email: 'asha@acme.example',
    roleLabel: 'employee',
    department: 'Engineering',
  },
  {
    id: 'hr-lead',
    name: 'Priya',
    email: 'priya@acme.example',
    roleLabel: 'hr',
    department: 'HR',
  },
];

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'leave-policy',
    title: 'Leave Policy',
    visibility: 'general',
    department: null,
    updatedAt: '2026-01-15',
    sections: [
      {
        id: 'annual-leave',
        sectionTitle: 'Annual leave',
        summaryAnswer: 'Every employee gets 24 days of paid annual leave in a calendar year.',
        details:
          'Annual leave accrues monthly from your start date and can be requested through the internal time-off portal with manager approval.',
        keywords: ['annual', 'leave', 'vacation', 'pto', 'days', 'paid', 'holiday', 'holidays', 'time', 'off', 'calendar', 'year'],
        phrases: ['annual leave', 'paid leave', 'days of annual leave', 'how many days', 'time off', 'vacation days'],
      },
      {
        id: 'leave-carryover',
        sectionTitle: 'Leave carryover',
        summaryAnswer: 'Up to 5 unused annual leave days may be carried over into the next calendar year and must be used by March 31.',
        details:
          'Unused days beyond the 5-day carryover limit expire at year end unless local statutory rules require otherwise.',
        keywords: ['carryover', 'carry', 'over', 'unused', 'rollover', 'expire', 'march', 'remaining'],
        phrases: ['carry over', 'carryover', 'unused leave', 'roll over'],
      },
      {
        id: 'sick-leave',
        sectionTitle: 'Sick leave',
        summaryAnswer: 'Employees receive up to 12 days of paid sick leave per calendar year.',
        details:
          'Notify your manager as early as possible on the day of absence. A medical note is required for absences exceeding 3 consecutive working days.',
        keywords: ['sick', 'illness', 'medical', 'doctor', 'unwell', 'health', 'note', 'certificate'],
        phrases: ['sick leave', 'sick days', 'medical note', 'call in sick'],
      },
      {
        id: 'parental-leave',
        sectionTitle: 'Parental leave',
        summaryAnswer: 'Primary caregivers receive 16 weeks of paid parental leave and secondary caregivers receive 6 weeks of paid parental leave.',
        details:
          'Parental leave may be taken within 12 months of birth, adoption, or foster placement with at least 4 weeks notice.',
        keywords: ['parental', 'maternity', 'paternity', 'adoption', 'baby', 'child', 'birth', 'caregiver', 'weeks'],
        phrases: ['parental leave', 'maternity leave', 'paternity leave'],
      },
    ],
  },
  {
    id: 'code-of-conduct',
    title: 'Code of Conduct',
    visibility: 'general',
    department: null,
    updatedAt: '2026-02-01',
    sections: [
      {
        id: 'respectful-workplace',
        sectionTitle: 'Respectful workplace',
        summaryAnswer: 'All employees must maintain a respectful, inclusive, and harassment-free workplace in all offices and online channels.',
        details:
          'Discrimination, harassment, or retaliation of any kind is strictly prohibited. Concerns can be reported confidentially to HR or your manager.',
        keywords: ['respect', 'respectful', 'harassment', 'conduct', 'behavior', 'discrimination', 'inclusive', 'workplace', 'ethics'],
        phrases: ['code of conduct', 'respectful workplace', 'harassment policy', 'report concern'],
      },
      {
        id: 'working-hours-hybrid',
        sectionTitle: 'Working hours and hybrid work',
        summaryAnswer: 'Core collaboration hours are 10:00 AM to 4:00 PM local time, and employees may work remotely up to 2 days per week.',
        details:
          'Full-time schedules are 40 hours per week. Hybrid arrangements should be coordinated with your team lead.',
        keywords: ['remote', 'hybrid', 'hours', 'working', 'schedule', 'wfh', 'office', 'home', 'flex'],
        phrases: ['work from home', 'working hours', 'remote work', 'hybrid work', 'core hours'],
      },
      {
        id: 'confidentiality',
        sectionTitle: 'Confidentiality and data handling',
        summaryAnswer: 'Employees must protect confidential company records, source code, and customer data and never share internal documents externally.',
        details:
          'Only use approved company devices and repositories for business files. Confidentiality obligations continue after employment ends.',
        keywords: ['confidential', 'confidentiality', 'nda', 'data', 'security', 'secret', 'external', 'share', 'privacy'],
        phrases: ['confidential information', 'data handling', 'share documents'],
      },
      {
        id: 'gifts-conflicts',
        sectionTitle: 'Gifts and conflicts of interest',
        summaryAnswer: 'Employees must disclose potential conflicts of interest and may not accept vendor gifts valued above $50.',
        details:
          'Any outside employment or board advisory role in a related industry requires prior written disclosure.',
        keywords: ['gift', 'gifts', 'conflict', 'interest', 'vendor', 'bribe', 'outside', 'disclosure', '50'],
        phrases: ['conflict of interest', 'conflicts of interest', 'vendor gift', 'accept gifts'],
      },
    ],
  },
  {
    id: 'salary-bands',
    title: 'Salary Bands',
    visibility: 'department',
    department: 'HR',
    updatedAt: '2026-03-10',
    sections: [
      {
        id: 'compensation-levels',
        sectionTitle: 'Compensation levels',
        summaryAnswer: 'Standard full-time salary bands are $115,000–$140,000 for Level 3, $142,000–$175,000 for Level 4, and $178,000–$215,000 for Level 5.',
        details:
          'Placement within a band reflects scope, sustained impact, and internal equity benchmarks maintained by HR.',
        keywords: ['salary', 'salaries', 'band', 'bands', 'compensation', 'pay', 'grade', 'level', 'range', 'l3', 'l4', 'l5', 'wage'],
        phrases: ['salary band', 'salary bands', 'pay band', 'compensation level', 'compensation levels', 'pay range', 'salary range'],
      },
      {
        id: 'annual-review-cycle',
        sectionTitle: 'Annual compensation review',
        summaryAnswer: 'Annual salary band adjustments are reviewed by HR each April based on market benchmarks and calibration.',
        details:
          'Off-cycle adjustments require VP and HR Compensation approval with documented market or promotion justification.',
        keywords: ['raise', 'promotion', 'merit', 'adjustment', 'april', 'benchmark', 'midpoint', 'review'],
        phrases: ['salary review', 'compensation review', 'pay raise', 'merit increase'],
      },
      {
        id: 'bonus-equity-bands',
        sectionTitle: 'Bonus and equity targets',
        summaryAnswer: 'Target annual bonuses are 10% at Level 3, 15% at Level 4, and 20% at Level 5, with standard four-year equity vesting.',
        details:
          'Bonus payouts depend on company performance multipliers and individual rating eligibility.',
        keywords: ['bonus', 'equity', 'stock', 'options', 'rsu', 'vesting', 'target', 'variable'],
        phrases: ['bonus target', 'equity grant', 'salary and bonus'],
      },
    ],
  },
];
