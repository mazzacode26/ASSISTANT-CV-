import React, { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, Download, FileText, Mail, MessageSquare, Phone, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { JarvisConsole } from "./components/JarvisConsole";
import {
  CONTACT_INFO,
  CV_PDF_PATH,
  EDUCATION,
  EXPERIENCES,
  SKILLS_LIST,
  UI_COPY,
  type ExperienceCategory,
  type Language,
} from "./data/arthurProfile";
import { useJarvisLive } from "./hooks/useJarvisLive";

const TRANSITION_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [language, setLanguage] = useState<Language>("en");
  const [filter, setFilter] = useState<ExperienceCategory>("all");
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const copy = UI_COPY[language];

  const handleFocusSection = useCallback((section: string, highlightId: string | null) => {
    if (highlightId) {
      setHighlightedId(highlightId);
      if (highlightId === "onoff" || highlightId === "matera") {
        setFilter((prev) => (prev === "growth" ? "all" : prev));
      } else if (highlightId === "mve" || highlightId === "sneakers") {
        setFilter((prev) => (prev === "sales" ? "all" : prev));
      }
    }

    const targetId = highlightId
      ? `item-${highlightId}`
      : section === "overview"
        ? "overview"
        : section;

    window.setTimeout(() => {
      const el = document.getElementById(targetId) || document.getElementById(section);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 80);
  }, []);

  useEffect(() => {
    if (!highlightedId) return;
    const timer = window.setTimeout(() => setHighlightedId(null), 6000);
    return () => window.clearTimeout(timer);
  }, [highlightedId]);

  useEffect(() => {
    if (!cvModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCvModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cvModalOpen]);

  const jarvis = useJarvisLive({
    language,
    onFocusSection: handleFocusSection,
  });

  const handleSpeakTrigger = (prompt?: string) => {
    const consoleEl = document.getElementById("jarvis-console");
    if (consoleEl) {
      consoleEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    void jarvis.startSession(prompt);
  };

  const filteredExperiences = EXPERIENCES.filter(
    (exp) => filter === "all" || exp.category === filter
  );

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 selection:bg-[#1B2A4A] selection:text-[#FAF7F2]">
      {/* Strict 3-Zone Header */}
      <header className="sticky top-0 z-30 border-b border-stone-900/10 bg-[#FAF7F2]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          <a
            href="#overview"
            className="font-display shrink-0 whitespace-nowrap text-2xl font-semibold tracking-tight text-stone-900"
          >
            Arthur Lambeau
          </a>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 text-sm font-medium text-stone-600 md:flex"
          >
            <a
              href="#overview"
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-stone-900 hover:underline"
            >
              {copy.nav.overview}
            </a>
            <a
              href="#experience"
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-stone-900 hover:underline"
            >
              {copy.nav.experience}
            </a>
            <a
              href="#education"
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-stone-900 hover:underline"
            >
              {copy.nav.education}
            </a>
            <a
              href="#contact"
              className="shrink-0 whitespace-nowrap underline-offset-4 transition-colors duration-150 hover:text-stone-900 hover:underline"
            >
              {copy.nav.contact}
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleSpeakTrigger()}
            className="shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#1B2A4A] px-4 py-2 text-xs font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#121d35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A]"
          >
            {copy.nav.cta}
          </button>
        </div>
      </header>

      <main>
        {/* Hero Split Section */}
        <section id="overview" className="mx-auto max-w-6xl px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Editorial Thesis & Controls */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                {/* Language Segmented Selector */}
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                  <div
                    role="group"
                    aria-label="Language"
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-900/10 bg-[#F3EFE6] p-1"
                  >
                    {(
                      [
                        { code: "en", label: "English" },
                        { code: "fr", label: "Français" },
                        { code: "es", label: "Español" },
                      ] as const
                    ).map((langOption) => (
                      <button
                        key={langOption.code}
                        type="button"
                        onClick={() => setLanguage(langOption.code)}
                        className={`min-h-[32px] cursor-pointer whitespace-nowrap rounded-md px-3 py-1 text-xs font-medium transition-colors duration-150 ${
                          language === langOption.code
                            ? "bg-[#FDFBF7] text-stone-900 shadow-xs"
                            : "text-stone-600 hover:text-stone-900"
                        }`}
                      >
                        {langOption.label}
                      </button>
                    ))}
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={language}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: TRANSITION_EASE }}
                  >
                    <p className="text-xs font-medium tracking-wide text-stone-500">
                      {copy.hero.kicker}
                    </p>

                    <h1
                      className="font-display mt-4 text-balance font-semibold tracking-tight text-stone-900"
                      style={{
                        fontSize: "clamp(2.6rem, 4.4vw, 3.9rem)",
                        lineHeight: 1.05,
                      }}
                    >
                      {copy.hero.headline}
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600">
                      {copy.hero.lead}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Hero Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-stone-900/10 pt-7">
                <button
                  type="button"
                  onClick={() => handleSpeakTrigger()}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B2A4A] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#121d35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B2A4A]"
                >
                  <span>{copy.hero.talkBtn}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={CV_PDF_PATH}
                  download="Arthur_Lambeau_CV.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-stone-900/15 bg-[#FDFBF7] px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors duration-200 hover:bg-[#F3EFE6]"
                >
                  <Download className="h-4 w-4 text-stone-600" />
                  <span>{copy.hero.downloadCv}</span>
                </a>

                <button
                  type="button"
                  onClick={() => setCvModalOpen(true)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium text-stone-600 underline-offset-4 transition-colors duration-150 hover:text-stone-900 hover:underline"
                >
                  <FileText className="h-4 w-4" />
                  <span>{copy.hero.viewCv}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Jarvis Live Voice Console */}
            <div className="lg:col-span-6">
              <JarvisConsole
                copy={copy.jarvis}
                language={language}
                status={jarvis.status}
                isMuted={jarvis.isMuted}
                isSpeaking={jarvis.isSpeaking}
                micAvailable={jarvis.micAvailable}
                errorMessage={jarvis.errorMessage}
                transcripts={jarvis.transcripts}
                audioLevel={jarvis.audioLevel}
                onStart={jarvis.startSession}
                onEnd={jarvis.endSession}
                onToggleMute={jarvis.toggleMute}
                onSendText={jarvis.sendTextPrompt}
              />
            </div>
          </div>

          {/* Full-Width 4-Column KPI Strip */}
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-stone-900/10 bg-stone-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.kpis.map((kpi) => (
              <div key={kpi.label} className="bg-[#FDFBF7] px-6 py-6">
                <div className="font-tabular text-2xl font-medium tracking-tight text-stone-900 sm:text-3xl">
                  {kpi.value}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-stone-600">
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="border-t border-stone-900/10 bg-[#F3EFE6]/55 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-6 border-b border-stone-900/10 pb-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                  {copy.sections.experienceTitle}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-stone-600">
                  {copy.sections.experienceLead}
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Experience filter"
                className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg border border-stone-900/10 bg-[#FAF7F2] p-1 md:self-auto"
              >
                {(
                  [
                    { id: "all", label: copy.sections.filters.all },
                    { id: "sales", label: copy.sections.filters.sales },
                    { id: "growth", label: copy.sections.filters.growth },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`min-h-[36px] cursor-pointer whitespace-nowrap rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      filter === tab.id
                        ? "bg-[#1B2A4A] text-[#FAF7F2]"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredExperiences.map((exp, index) => {
                  const isFocused = highlightedId === exp.id;
                  return (
                    <motion.article
                      layout
                      key={exp.id}
                      id={`item-${exp.id}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.24, delay: index * 0.04, ease: TRANSITION_EASE }}
                      className={`flex flex-col justify-between rounded-2xl border p-7 transition-all duration-300 ${
                        isFocused
                          ? "border-[#1B2A4A] bg-[#FDFBF7] ring-1 ring-[#1B2A4A]"
                          : "border-stone-900/10 bg-[#FDFBF7] hover:border-stone-900/20"
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                          <span>{exp.location}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.period[language]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{exp.type[language]}</span>
                        </div>

                        <div className="mt-3 flex items-start justify-between gap-4">
                          <div>
                            <h3 className="font-display text-2xl font-semibold tracking-tight text-stone-900">
                              {exp.company}
                            </h3>
                            <p className="mt-1 text-sm font-medium text-stone-700">
                              {exp.role[language]}
                            </p>
                          </div>

                          <div className="shrink-0 text-right">
                            <div className="font-tabular text-xl font-medium text-[#1B2A4A]">
                              {exp.headlineMetric}
                            </div>
                          </div>
                        </div>

                        <p className="mt-2 text-xs text-stone-500">
                          {exp.headlineMetricLabel[language]}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-stone-900/8 pt-5 text-sm leading-relaxed text-stone-600">
                          {exp.bullets[language].map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full bg-stone-400"
                                aria-hidden="true"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-stone-900/8 pt-4">
                        <button
                          type="button"
                          onClick={() => handleSpeakTrigger(exp.jarvisPrompt[language])}
                          className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 text-xs font-medium text-[#1B2A4A] underline-offset-4 transition-colors duration-150 hover:text-[#121d35] hover:underline"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>{copy.sections.askJarvisRole}</span>
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* Education & Capabilities Section */}
        <section id="education" className="border-t border-stone-900/10 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                {copy.sections.educationTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-stone-600">
                {copy.sections.educationLead}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {EDUCATION.map((edu) => {
                const isFocused = highlightedId === edu.id;
                return (
                  <article
                    key={edu.id}
                    id={`item-${edu.id}`}
                    className={`rounded-2xl border p-7 transition-all duration-300 ${
                      isFocused
                        ? "border-[#1B2A4A] bg-[#FDFBF7] ring-1 ring-[#1B2A4A]"
                        : "border-stone-900/10 bg-[#FDFBF7]"
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span>{edu.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{edu.period[language]}</span>
                    </div>
                    <h3 className="font-display mt-3 text-2xl font-semibold tracking-tight text-stone-900">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1B2A4A]">
                      {edu.degree[language]}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-stone-600">
                      {edu.summary[language]}
                    </p>
                  </article>
                );
              })}
            </div>

            {/* Stack, Languages & Mindset */}
            <div id="skills" className="mt-16 border-t border-stone-900/10 pt-14">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
                {copy.sections.capabilitiesTitle}
              </h2>

              <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {copy.sections.stackHeading}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-stone-800">
                    {SKILLS_LIST.join(" · ")}
                  </p>
                </div>

                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {copy.sections.languagesHeading}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-stone-800">
                    {copy.sections.languagesDetail.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-stone-500">
                    {copy.sections.activitiesHeading}
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm text-stone-800">
                    {copy.sections.activitiesDetail.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Executive Sign-off */}
        <section
          id="contact"
          className="border-t border-stone-900/10 bg-[#F3EFE6]/70 py-16 sm:py-20"
        >
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-10 px-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-stone-500">
                {copy.sections.contactAvailability}
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-semibold tracking-tight text-stone-900 sm:text-4xl">
                {copy.sections.contactTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                {copy.sections.contactLead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CONTACT_INFO.emailHref}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#1B2A4A] px-5 py-2.5 text-sm font-medium text-[#FAF7F2] transition-colors duration-200 hover:bg-[#121d35]"
              >
                <Mail className="h-4 w-4" />
                <span>{CONTACT_INFO.email}</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-stone-900/15 bg-[#FDFBF7] px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors duration-200 hover:bg-[#FAF7F2]"
              >
                <Phone className="h-4 w-4 text-stone-600" />
                <span className="font-tabular">{CONTACT_INFO.phone}</span>
              </a>

              <a
                href={CONTACT_INFO.linkedinSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-stone-900/15 bg-[#FDFBF7] px-4 py-2.5 text-sm font-medium text-stone-800 transition-colors duration-200 hover:bg-[#FAF7F2]"
              >
                <span>{copy.sections.linkedinCta}</span>
                <ArrowUpRight className="h-4 w-4 text-stone-600" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-900/10 bg-[#FAF7F2] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-stone-500 sm:flex-row sm:items-center">
          <span>
            Arthur Lambeau · {CONTACT_INFO.city} · {CONTACT_INFO.email}
          </span>
          <div className="flex items-center gap-5">
            <a href={CV_PDF_PATH} download="Arthur_Lambeau_CV.pdf" className="hover:text-stone-900">
              {copy.hero.downloadCv}
            </a>
            <button
              type="button"
              onClick={() => handleSpeakTrigger()}
              className="cursor-pointer hover:text-stone-900"
            >
              {copy.nav.cta}
            </button>
          </div>
        </div>
      </footer>

      {/* CV PDF Preview Modal */}
      <AnimatePresence>
        {cvModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={copy.sections.cvModalTitle}
            onClick={() => setCvModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2, ease: TRANSITION_EASE }}
              className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-stone-900/15 bg-[#FAF7F2]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-stone-900/10 px-6 py-4">
                <h3 className="font-display text-xl font-semibold text-stone-900">
                  {copy.sections.cvModalTitle}
                </h3>
                <div className="flex items-center gap-3">
                  <a
                    href={CV_PDF_PATH}
                    download="Arthur_Lambeau_CV.pdf"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1B2A4A] px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] hover:bg-[#121d35]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{copy.hero.downloadCv}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setCvModalOpen(false)}
                    aria-label={copy.sections.close}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-stone-900/15 text-stone-700 hover:bg-[#F3EFE6]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={CV_PDF_PATH}
                title={copy.sections.cvModalTitle}
                className="h-full w-full flex-1 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
