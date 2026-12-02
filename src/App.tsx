import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  Building2,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  Menu,
  Rocket,
  Search,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  AUDIENCES,
  IMPACT_JOURNEY,
  PROGRAMS,
  type AudienceId,
  type ProgramItem,
} from './data/interactupData';
import { NexusCanvas } from './components/NexusCanvas';
import { ActionDrawer } from './components/ActionDrawer';

const AUDIENCE_ICONS: Record<AudienceId, typeof GraduationCap> = {
  students: GraduationCap,
  colleges: Building2,
  brands: Zap,
  communities: Users,
};

export default function App() {
  const [activeAudience, setActiveAudience] = useState<AudienceId>('students');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerProgram, setDrawerProgram] = useState<string | undefined>(undefined);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentAudience = useMemo(
    () => AUDIENCES.find((a) => a.id === activeAudience) ?? AUDIENCES[0],
    [activeAudience]
  );

  const filteredPrograms = useMemo(() => {
    return PROGRAMS.filter((p) => {
      const catOk = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const searchOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.prizeOrOutcome.toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [selectedCategory, searchQuery]);

  const openOnboarding = (audience: AudienceId, programTitle?: string) => {
    setActiveAudience(audience);
    setDrawerProgram(programTitle);
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#06070d] text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06070d]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-lg shadow-indigo-500/25">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-lg font-bold tracking-tight text-white">
                InteractUp
              </span>
              <span className="ml-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-300">
                Nexus
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <a href="#ecosystem" className="transition hover:text-white">Ecosystem</a>
            <a href="#programs" className="transition hover:text-white">Competitions</a>
            <a href="#journey" className="transition hover:text-white">Impact Journey</a>
            <button
              onClick={() => openOnboarding(activeAudience)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-500"
            >
              Join Nexus <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </nav>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-300 hover:bg-white/10 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#0a0c18] px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm text-slate-200">
              <a href="#ecosystem" onClick={() => setMobileMenuOpen(false)}>Ecosystem</a>
              <a href="#programs" onClick={() => setMobileMenuOpen(false)}>Competitions</a>
              <a href="#journey" onClick={() => setMobileMenuOpen(false)}>Impact Journey</a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openOnboarding(activeAudience);
                }}
                className="mt-1 rounded-xl bg-indigo-600 px-4 py-2 text-center font-semibold text-white"
              >
                Join Nexus
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section with Interactive Constellation Canvas */}
      <section className="relative overflow-hidden border-b border-white/10">
        <NexusCanvas />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-[#06070d]/55 to-[#06070d]" />

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:pt-24">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Registered National-Level Youth Empowerment NGO
            </div>
            <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Where Youth Ambition Meets{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                National Execution
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              InteractUp connects ambitious students, progressive colleges, forward-thinking brands, and grassroots
              communities through national competitions, leadership cohorts, and international youth summits.
            </p>
          </div>

          {/* Interactive Audience Selector Pill Bar */}
          <div className="mx-auto mt-10 max-w-4xl">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
              Select Your Lens To Experience InteractUp
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {AUDIENCES.map((aud) => {
                const Icon = AUDIENCE_ICONS[aud.id];
                const isActive = aud.id === activeAudience;
                return (
                  <button
                    key={aud.id}
                    onClick={() => setActiveAudience(aud.id)}
                    className={`flex items-center justify-center gap-2 rounded-2xl border px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? 'border-indigo-400/60 bg-indigo-600/25 text-white shadow-lg shadow-indigo-500/20'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:bg-white/10'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-cyan-300" />
                    <span>{aud.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Dynamic Audience Spotlight Card */}
          <div className="glass-panel mx-auto mt-8 max-w-5xl rounded-3xl p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
              <div className="lg:col-span-3">
                <span
                  className={`inline-block rounded-full bg-gradient-to-r ${currentAudience.accent} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950`}
                >
                  {currentAudience.badgeText}
                </span>
                <h2 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {currentAudience.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {currentAudience.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => openOnboarding(currentAudience.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
                  >
                    {currentAudience.ctaText} <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#programs"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                  >
                    View Active Tracks
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 lg:col-span-2 lg:grid-cols-1">
                {currentAudience.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-slate-400">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Audience Ecosystem Deep Dive */}
      <section id="ecosystem" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              4-Pillar Architecture
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
              Built For Every Stakeholder in Youth Empowerment
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Currently viewing value pillars for{' '}
            <span className="font-semibold text-indigo-300">{currentAudience.label}</span>. Switch lenses above or below.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {currentAudience.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="glass-panel glass-panel-hover rounded-2xl p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 font-mono text-sm font-bold text-indigo-300">
                0{idx + 1}
              </div>
              <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Programs & Competitions Explorer */}
      <section id="programs" className="border-y border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Live & Upcoming Opportunities
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
                Competitions, Summits & Leadership Arenas
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search challenges, prizes..."
                  className="w-full rounded-xl border border-white/10 bg-[#0b0e1c] py-2 pl-9 pr-3 text-sm text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none sm:w-60"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['All', 'Hackathon', 'Summit', 'Leadership', 'Case & Brand'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                      selectedCategory === cat
                        ? 'bg-indigo-600 text-white'
                        : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredPrograms.map((prog) => (
              <div
                key={prog.id}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-cyan-300">
                      {prog.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        prog.status === 'Live Now'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : prog.status === 'Applications Open'
                          ? 'bg-indigo-500/20 text-indigo-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {prog.status} · Due {prog.deadline}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-white">{prog.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{prog.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1">
                      <Award className="h-3.5 w-3.5 text-amber-400" /> {prog.prizeOrOutcome}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1">
                      <Globe2 className="h-3.5 w-3.5 text-cyan-400" /> {prog.mode}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="text-xs font-semibold text-indigo-300 transition hover:text-indigo-200"
                  >
                    Inspect Full Brief →
                  </button>
                  <button
                    onClick={() => openOnboarding(prog.audience[0], prog.title)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
                  >
                    Register / Apply <Rocket className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Storytelling Journey */}
      <section id="journey" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-widest text-fuchsia-400">
            Interactive Storytelling
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">
            From First Campus Idea To Global Youth Impact
          </h2>
          <p className="mt-3 text-sm text-slate-400">
            How InteractUp transforms fragmented student events into a unified national launchpad.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_JOURNEY.map((stage) => (
            <div key={stage.step} className="glass-panel rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-bold text-indigo-400">{stage.step}</span>
                <Layers className="h-4 w-4 text-slate-500" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-white">{stage.title}</h3>
              <div className="text-xs font-medium text-cyan-300">{stage.subtitle}</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">{stage.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#04050a] py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-display text-lg font-bold text-white">InteractUp Nexus</div>
            <p className="mt-1 max-w-md text-xs text-slate-400">
              Reimagined digital experience for InteractUp (registered national-level youth empowerment NGO). Built for
              the InteractUp Nexus National Hackathon.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => openOnboarding('students')}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            >
              Student Track
            </button>
            <button
              onClick={() => openOnboarding('colleges')}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            >
              Campus Chapter
            </button>
            <button
              onClick={() => openOnboarding('brands')}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition hover:bg-white/10"
            >
              Brand Partnership
            </button>
          </div>
        </div>
      </footer>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="glass-panel relative w-full max-w-lg rounded-2xl p-6">
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="rounded-full bg-indigo-500/20 px-2.5 py-1 text-xs font-semibold text-indigo-300">
              {selectedProgram.category} · {selectedProgram.status}
            </span>
            <h3 className="font-display mt-3 text-2xl font-bold text-white">
              {selectedProgram.title}
            </h3>
            <p className="mt-2 text-sm text-slate-300">{selectedProgram.summary}</p>
            <div className="mt-4 space-y-2 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Highlights
              </div>
              {selectedProgram.highlights.map((h) => (
                <div key={h} className="text-sm text-slate-200">
                  • {h}
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setSelectedProgram(null)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300 hover:bg-white/10"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const p = selectedProgram;
                  setSelectedProgram(null);
                  openOnboarding(p.audience[0], p.title);
                }}
                className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-500"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Onboarding Action Drawer */}
      <ActionDrawer
        open={drawerOpen}
        initialAudience={activeAudience}
        initialProgram={drawerProgram}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
