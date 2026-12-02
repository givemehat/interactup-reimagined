import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Layers,
  Menu,
  Search,
  ShieldCheck,
  Users,
  X,
  Briefcase,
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
  brands: Briefcase,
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
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Institutional Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-800 text-white shadow-sm">
              <Compass className="h-5 w-5" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-extrabold tracking-tight text-slate-900">
                InteractUp
              </span>
              <span className="hidden text-xs font-medium text-slate-500 sm:inline">
                National Youth NGO
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#stakeholders" className="transition hover:text-slate-900">Stakeholders</a>
            <a href="#programs" className="transition hover:text-slate-900">Programs & Summits</a>
            <a href="#journey" className="transition hover:text-slate-900">Impact Model</a>
            <button
              onClick={() => openOnboarding(activeAudience)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800"
            >
              Partner / Apply <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </nav>

          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              <a href="#stakeholders" onClick={() => setMobileMenuOpen(false)}>Stakeholders</a>
              <a href="#programs" onClick={() => setMobileMenuOpen(false)}>Programs & Summits</a>
              <a href="#journey" onClick={() => setMobileMenuOpen(false)}>Impact Model</a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  openOnboarding(activeAudience);
                }}
                className="mt-1 rounded-xl bg-slate-900 px-4 py-2 text-center font-semibold text-white"
              >
                Partner / Apply
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <NexusCanvas />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-50/40 via-white/75 to-white" />

        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              Registered National-Level Youth Empowerment NGO
            </div>
            <h1 className="font-display mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Empowering India’s Youth Through{' '}
              <span className="text-blue-800">Structured Opportunity</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              InteractUp unites students, educational institutions, corporate partners, and grassroots communities on a
              single national platform for competitions, leadership cohorts, entrepreneurship, and global summits.
            </p>
          </div>

          {/* Stakeholder Track Switcher */}
          <div className="mx-auto mt-10 max-w-4xl">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
              Select Your Stakeholder Track
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {AUDIENCES.map((aud) => {
                const Icon = AUDIENCE_ICONS[aud.id];
                const isActive = aud.id === activeAudience;
                return (
                  <button
                    key={aud.id}
                    onClick={() => setActiveAudience(aud.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl border px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                      isActive
                        ? 'border-blue-800 bg-blue-800 text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-blue-100' : 'text-blue-700'}`} />
                    <span>{aud.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Spotlight Card */}
          <div className="surface-card mx-auto mt-7 max-w-5xl rounded-2xl p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-5 lg:items-center">
              <div className="lg:col-span-3">
                <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  {currentAudience.badgeText}
                </span>
                <h2 className="font-display mt-3.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                  {currentAudience.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {currentAudience.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    onClick={() => openOnboarding(currentAudience.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-900"
                  >
                    {currentAudience.ctaText} <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href="#programs"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Browse Programs
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 lg:col-span-2 lg:grid-cols-1">
                {currentAudience.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-200 bg-slate-50/80 p-4"
                  >
                    <div className="font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                      {m.value}
                    </div>
                    <div className="mt-0.5 text-xs font-medium text-slate-500">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Institutional Trust Strip */}
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> Registered National NGO
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> 180+ Partner Campuses Across 24 States
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> International Development Society (IDS) Network
            </span>
          </div>
        </div>
      </section>

      {/* 4-Stakeholder Pillars */}
      <section id="stakeholders" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-800">
              Stakeholder Architecture
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Designed for Every Pillar of the Ecosystem
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Showing dedicated offerings for{' '}
            <span className="font-semibold text-blue-800">{currentAudience.label}</span>.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {currentAudience.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="surface-card surface-card-hover rounded-2xl p-6">
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 font-mono text-xs font-bold text-blue-800">
                0{idx + 1}
              </div>
              <h3 className="font-display text-lg font-bold text-slate-900">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Programs & Competitions Directory */}
      <section id="programs" className="border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                Programs & Initiatives
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
                National Competitions, Summits & Cohorts
              </h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search programs, outcomes..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:outline-none sm:w-60"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['All', 'Hackathon', 'Summit', 'Leadership', 'Case & Brand'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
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
                className="surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                      {prog.category}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                        prog.status === 'Live Now'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : prog.status === 'Applications Open'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {prog.status} · Due {prog.deadline}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-bold text-slate-900">{prog.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{prog.summary}</p>

                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1">
                      <Award className="h-3.5 w-3.5 text-blue-700" /> {prog.prizeOrOutcome}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1">
                      <Globe2 className="h-3.5 w-3.5 text-teal-700" /> {prog.mode}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <button
                    onClick={() => setSelectedProgram(prog)}
                    className="text-xs font-semibold text-blue-800 transition hover:text-blue-900"
                  >
                    View Program Brief →
                  </button>
                  <button
                    onClick={() => openOnboarding(prog.audience[0], prog.title)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-800"
                  >
                    Apply / Register <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Model */}
      <section id="journey" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-800">
            Our Operating Model
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
            From Campus Potential to Measurable Impact
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            A structured four-stage pathway connecting grassroots student talent with national and international opportunities.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_JOURNEY.map((stage) => (
            <div key={stage.step} className="surface-card rounded-2xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xl font-bold text-blue-800">{stage.step}</span>
                <Layers className="h-4 w-4 text-slate-400" />
              </div>
              <h3 className="font-display mt-4 text-lg font-bold text-slate-900">{stage.title}</h3>
              <div className="text-xs font-semibold text-teal-700">{stage.subtitle}</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{stage.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="font-display text-lg font-bold text-slate-900">InteractUp</div>
            <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-500">
              Registered national-level youth empowerment NGO connecting students, colleges, brands, and communities.
              Reimagined for the InteractUp Nexus National Hackathon.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => openOnboarding('students')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Student Track
            </button>
            <button
              onClick={() => openOnboarding('colleges')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Campus Chapters
            </button>
            <button
              onClick={() => openOnboarding('brands')}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Corporate & CSR
            </button>
          </div>
        </div>
      </footer>

      {/* Program Details Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="surface-card relative w-full max-w-lg rounded-2xl p-6">
            <button
              onClick={() => setSelectedProgram(null)}
              className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Close details"
            >
              <X className="h-5 w-5" />
            </button>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
              {selectedProgram.category} · {selectedProgram.status}
            </span>
            <h3 className="font-display mt-3 text-2xl font-bold text-slate-900">
              {selectedProgram.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{selectedProgram.summary}</p>
            <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Program Highlights
              </div>
              {selectedProgram.highlights.map((h) => (
                <div key={h} className="text-sm text-slate-700">
                  • {h}
                </div>
              ))}
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setSelectedProgram(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  const p = selectedProgram;
                  setSelectedProgram(null);
                  openOnboarding(p.audience[0], p.title);
                }}
                className="rounded-xl bg-blue-800 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-900"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Stakeholder Onboarding Drawer */}
      <ActionDrawer
        open={drawerOpen}
        initialAudience={activeAudience}
        initialProgram={drawerProgram}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  );
}
