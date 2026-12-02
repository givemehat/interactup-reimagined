import { useState } from 'react';
import { X, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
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
    title: 'Join InteractUp Youth Arena',
    orgLabel: 'College / Current Organization',
    orgPlaceholder: 'e.g., IIIT / GBU / Working Professional',
    goalPlaceholder: 'e.g., Compete in Nexus Hackathon, apply for Founder’s Office PPO',
  },
  colleges: {
    title: 'Launch an InteractUp Campus Chapter',
    orgLabel: 'Institution / Cell Name',
    orgPlaceholder: 'e.g., E-Cell / Placement Cell / Tech Society',
    goalPlaceholder: 'e.g., Co-host national hackathon or leadership summit on campus',
  },
  brands: {
    title: 'Partner With InteractUp (CSR & Talent)',
    orgLabel: 'Company / Brand Name',
    orgPlaceholder: 'e.g., Acme Labs / FinTech Corp',
    goalPlaceholder: 'e.g., Sponsor a national case sprint or hire top 1% builders',
  },
  communities: {
    title: 'Connect Your Community / Venture',
    orgLabel: 'Community / Startup Name',
    orgPlaceholder: 'e.g., Youth Builders Collective',
    goalPlaceholder: 'e.g., Collaborate on IDS Youth Summit or regional meetups',
  },
};

export function ActionDrawer({ open, initialAudience, initialProgram, onClose }: ActionDrawerProps) {
  const [audience, setAudience] = useState<AudienceId>(initialAudience);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [goal, setGoal] = useState(initialProgram ? `Interested in: ${initialProgram}` : '');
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="glass-panel relative w-full max-w-lg rounded-2xl p-6 shadow-2xl">
        <button
          onClick={resetAndClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {submittedId ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-white">Nexus Pass Generated!</h3>
            <p className="mt-2 text-sm text-slate-300">
              Your interactive onboarding brief has been recorded with reference ID{' '}
              <span className="rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-indigo-300">
                {submittedId}
              </span>
              .
            </p>
            <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-left text-xs text-slate-300">
              <div><strong className="text-white">Track:</strong> {audience.toUpperCase()}</div>
              <div><strong className="text-white">Name:</strong> {name}</div>
              <div><strong className="text-white">Organization:</strong> {org}</div>
              <div><strong className="text-white">Focus:</strong> {goal || 'General Ecosystem Onboarding'}</div>
            </div>
            <button
              onClick={resetAndClose}
              className="mt-6 w-full rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
            >
              Back to InteractUp Nexus
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-indigo-400">
              <Sparkles className="h-4 w-4" /> InteractUp Ecosystem Onboarding
            </div>
            <h3 className="text-xl font-bold text-white">{cfg.title}</h3>
            <p className="mt-1 text-xs text-slate-400">
              Select your role below—the portal adapts to your exact track.
            </p>

            <div className="mt-4 grid grid-cols-4 gap-1.5 rounded-xl bg-white/5 p-1">
              {(['students', 'colleges', 'brands', 'communities'] as AudienceId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAudience(id)}
                  className={`rounded-lg py-1.5 text-xs font-medium capitalize transition ${
                    audience === id
                      ? 'bg-indigo-600 text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {id}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">Full Name *</label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rajnish Singh"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">Email *</label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">{cfg.orgLabel} *</label>
                <input
                  required
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={cfg.orgPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Goal / Track Interest</label>
                <textarea
                  rows={2}
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  placeholder={cfg.goalPlaceholder}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
              >
                Generate Nexus Onboarding Pass <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
