import { useState } from 'react';
import { X, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import type { AudienceId } from '../data/interactupData';

interface ActionDrawerProps {
  open: boolean;
  initialAudience: AudienceId;
  initialProgram?: string;
  onClose: () => void;
}

const AUDIENCE_PROMPTS: Record<
  AudienceId,
  { title: string; orgLabel: string; orgPlaceholder: string; goalPlaceholder: string }
> = {
  students: {
    title: 'Student & Professional Registration',
    orgLabel: 'Institution / Current Organization',
    orgPlaceholder: 'e.g., IIIT / Delhi University / Working Professional',
    goalPlaceholder: 'e.g., Compete in National Hackathon or apply for Founder’s Office cohort',
  },
  colleges: {
    title: 'Institutional & Campus Chapter Inquiry',
    orgLabel: 'University / College / Cell Name',
    orgPlaceholder: 'e.g., Placement Cell / E-Cell / Student Affairs',
    goalPlaceholder: 'e.g., Co-host national competition or establish an InteractUp Campus Chapter',
  },
  brands: {
    title: 'Corporate & CSR Partnership Inquiry',
    orgLabel: 'Organization / Brand Name',
    orgPlaceholder: 'e.g., Enterprise CSR / Talent Acquisition Team',
    goalPlaceholder: 'e.g., Sponsor a national innovation track or recruit via case challenges',
  },
  communities: {
    title: 'Community & Venture Collaboration',
    orgLabel: 'Community / Startup Name',
    orgPlaceholder: 'e.g., Regional Youth Collective / Early-Stage Venture',
    goalPlaceholder: 'e.g., Partner on International Youth Summit (IDS) or founder meetups',
  },
};

export function ActionDrawer({ open, initialAudience, initialProgram, onClose }: ActionDrawerProps) {
  const [audience, setAudience] = useState<AudienceId>(initialAudience);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [goal, setGoal] = useState(initialProgram ? `Program of interest: ${initialProgram}` : '');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!open) return null;

  const cfg = AUDIENCE_PROMPTS[audience];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `IU-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setSubmittedId(code);
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setName('');
    setEmail('');
    setOrg('');
    setGoal('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="surface-card relative w-full max-w-lg rounded-2xl p-6 sm:p-7">
        <button
          onClick={resetAndClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submittedId ? (
          <div className="py-5 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">Submission Recorded</h3>
            <p className="mt-2 text-sm text-slate-600">
              Your inquiry has been logged with reference ID{' '}
              <span className="rounded bg-blue-50 px-2 py-0.5 font-mono font-semibold text-blue-800">
                {submittedId}
              </span>
              .
            </p>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-left text-xs text-slate-700 space-y-1">
              <div><strong className="text-slate-900">Stakeholder Track:</strong> {audience.toUpperCase()}</div>
              <div><strong className="text-slate-900">Applicant:</strong> {name} ({email})</div>
              <div><strong className="text-slate-900">Organization:</strong> {org}</div>
              <div><strong className="text-slate-900">Objective:</strong> {goal || 'General Ecosystem Inquiry'}</div>
            </div>
            <button
              onClick={resetAndClose}
              className="mt-6 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Return to InteractUp
            </button>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-700">
              <ShieldCheck className="h-4 w-4" /> InteractUp Stakeholder Portal
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900">{cfg.title}</h3>
            <p className="mt-1 text-xs text-slate-500">
              Select your stakeholder category to tailor the onboarding request.
            </p>

            <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl border border-slate-200 bg-slate-100 p-1">
              {(['students', 'colleges', 'brands', 'communities'] as AudienceId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAudience(id)}
                  className={`rounded-lg py-1.5 text-xs font-semibold capitalize transition ${
                    audience === id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Full Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rajnish Singh"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Official Email *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{cfg.orgLabel} *</label>
                <input
                  required
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={cfg.orgPlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Objective / Inquiry Details</label>
                <textarea
                  rows={2}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder={cfg.goalPlaceholder}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-900"
              >
                Submit Onboarding Request <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
