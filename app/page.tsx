import { cn } from "@/lib/utils";
import { GlassCard } from "@/components/glass/GlassCard";
import { BubblePop } from "@/components/glass/BubblePop";
import { LiquidPillNav } from "@/components/glass/LiquidPillNav";
import { GlassModal } from "@/components/glass/GlassModal";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export default function Home() {
  const { language, t, setLanguage } = useLanguage();

  return (
    <main className="flex flex-col flex-1 bg-background text-foreground">
      {/* Floating Liquid Glass Navbar with LiquidPillNav */}
      <nav className="liquid-glass fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b border-border/60">
        <div className="max-w-7xl mx-auto h-16 flex items-center justify-between px-6">
          {/* Bio Zone Emblem */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-accent-emerald flex items-center justify-center font-semibold text-sm">
              BZ
            </div>
            <h1 className="text-lg font-bold tracking-tighter text-foreground">{t("appName")}</h1>
          </div>

          {/* Language Toggle within Pill Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#pillars" className="text-muted hover:text-foreground transition-colors">
              {t("navLanguage")}
            </a>
          </div>

          {/* LiquidPillNav with language and section pills */}
          <LiquidPillNav
            activeIndex={0}
            onSelect={(index) => {
              // Handle navigation
              if (index === 0) {
                setLanguage(language === "si" ? "en" : "si");
              }
            }}
            items={[
              {
                label: language === "si" ? "EN" : "Sinhala",
                href: "#",
                disabled: false,
              },
              { label: "Dashboard", href: "/dashboard", disabled: false },
              { label: "Progress", href: "/progress", disabled: false },
            ]}
          />
          {/* LiquidPillNav */}

          {/* Language Toggle Button (fallback/mobile) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLanguage(language === "si" ? "en" : "si")}
              className={cn(
                "nav-pill-inactive",
                "nav-pill-active",
                language === "si" ? "peer-disabled" : "",
                "px-3 py-1 rounded-full text-sm transition-colors"
              )}
              aria-label={language === "si" ? "Switch to English" : "Switch to Sinhala"}
            >
              {language === "si" ? "EN" : "සිං"}
            </button>
            <span className="text-xs text-muted/70">
              {language === "si" ? "English" : "Sinhala"}
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex-1 py-24 px-6 md:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tighter text-foreground mb-6">
                {t("heroTitle")}
              </h2>
              <p className="text-lg text-muted/80 leading-relaxed mb-8">
                {t("heroSubtitle")}
              </p>
              <div className="space-y-4">
                <GlassCard variant="elevated">
                  <BubblePop delay={0.2}>
                    <div className="p-6 text-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mx-auto text-white font-bold text-sm">
                        BZ-2026-0001
                      </div>
                      <p className="mt-3 text-sm text-muted">{t("heroCardLabel")}</p>
                    </div>
                  </BubblePop>
                </GlassCard>
                <GlassCard variant="elevated" delay={0.4}>
                  <BubblePop delay={0.2}>
                    <div className="p-6 text-center">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center mx-auto text-muted">
                        <svg
                          className="w-7 h-7"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14m10-18L7.5 3.25m4.95 4.2l3.38 3.38m2.1 2.1l1.414-1.414M15 10a3 3 0 013 3h.5a3 3 0 010 6h-1a3 3 0 010-6H15m1.366-1.366l-.707-.707"
                          />
                        </svg>
                      </div>
                      <p className="mt-3 text-sm text-muted">{t("heroScoreLabel")}</p>
                    </div>
                  </BubblePop>
                </GlassCard>
              </div>
            </div>

            {/* Institute Emblem / Sample ID Card Preview */}
            <div className="relative">
              <GlassCard className="p-8 max-w-md">
                <div className="relative">
                  {/* Glow effect */}
                  <div className="absolute -inset-4 opacity-20 blur-2xl bg-emerald-500" />
                  <div className="relative p-6">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {t("heroCardLabel")}
                    </h3>
                    <p className="text-muted/80 text-sm">
                      BZ-2026-0001
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* Institute Pillars Grid */}
      <section id="pillars" className="py-24 px-6 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tighter text-foreground mb-4">
              {t("pillarsTitle")}
            </h2>
            <p className="text-muted/80 max-w-2xl mx-auto">
              {t("subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Unit Note Books */}
            <GlassCard variant="elevated">
              <div className="p-6 text-left">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m7.56.136-.828-.828a2 2 0 112.83-2.83l1.84 1.83a2 2 0 01-2.83 2.83L11.83 11H19a2 2 0 012 2v4a2 2 0 01-2 2h-2.87l.581 1.828a.5.5 0 01-.124.958l-1.1 2.22m-9.99 1L5 14l1.68 1.68m3.032 1.268l1.538 3.078m2.676-2.676l1.538-3.078m.136-.828l-.828.828a2 2 0 11-2.83-2.83L3.5 15.37l5.178-5.178m5.858 1.254l-.091.182m6.786-.688l-.521-.347"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {t("pillarUnitBooks")}
                </h4>
                <p className="text-muted/70 text-sm leading-relaxed">
                  Comprehensive unit note books covering all science topics
                </p>
              </div>
            </GlassCard>

            {/* Illustrated Picture Books */}
            <GlassCard variant="elevated" delay={0.1}>
              <div className="p-6 text-left">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {t("pillarPictureBooks")}
                </h4>
                <p className="text-muted/70 text-sm leading-relaxed">
                  Illustrated picture books making science concepts engaging
                </p>
              </div>
            </GlassCard>

            {/* Recorded Video Lessons */}
            <GlassCard variant="elevated" delay={0.2}>
              <div className="p-6 text-left">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-slate-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m7.56.136-.828-.828a2 2 0 112.83-2.83l1.84 1.83a2 2 0 01-2.83 2.83L11.83 11H19a2 2 0 012 2v4a2 2 0 01-2 2h-2.87l.581 1.828a.5.5 0 01-.124.958l-1.1 2.22m-9.99 1L5 14l1.68 1.68m3.032 1.268l1.538 3.078m2.676-2.676l1.538-3.078m.136-.828l-.828.828a2 2 0 11-2.83-2.83L3.5 15.37l5.178-5.178m5.858 1.254l-.091.182m6.786-.688l-.521-.347"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {t("pillarVideoLessons")}
                </h4>
                <p className="text-muted/70 text-sm leading-relaxed">
                  Recorded video lessons by Chandana Jayasinghe Sir
                </p>
              </div>
            </GlassCard>

            {/* Paper Mistake Diagnostics */}
            <GlassCard variant="elevated" delay={0.3}>
              <div className="p-6 text-left">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-amber-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4v2m2-2v2m2-2v2m-6-5h.01M16 12a4 4 0 11-8 0 4 4 0 018 0m5 3a7 7 0 01-2 14 7 7 0 012-14zm7 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {t("pillarPaperDiagnostics")}
                </h4>
                <p className="text-muted/70 text-sm leading-relaxed">
                  Paper mistake diagnostics for detailed performance analysis
                </p>
              </div>
            </GlassCard>

            {/* Personal Study Companion */}
            <GlassCard variant="elevated" delay={0.4}>
              <div className="p-6 text-left">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-6 h-6 text-emerald-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2m7.56.136-.828-.828a2 2 0 112.83-2.83l1.84 1.83a2 2 0 01-2.83 2.83L11.83 11H19a2 2 0 012 2v4a2 2 0 01-2 2h-2.87l.581 1.828a.5.5 0 01-.124.958l-1.1 2.22m-9.99 1L5 14l1.68 1.68m3.032 1.268l1.538 3.078m2.676-2.676l1.538-3.078m.136-.828l-.828.828a2 2 0 11-2.83-2.83L3.5 15.37l5.178-5.178m5.858 1.254l-.091.182m6.786-.688l-.521-.347"
                    />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-2">
                  {t("pillarStudyCompanion")}
                </h4>
                <p className="text-muted/70 text-sm leading-relaxed">
                  Personal study companion for focused learning paths
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-12 bg-background/80 backdrop-blur-lg border-t border-border/60">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            <div className="col-span-1 lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center font-semibold text-sm">
                  BZ
                </div>
                <h3 className="text-lg font-bold tracking-tighter text-foreground">{t("appName")}</h3>
              </div>
              <p className="text-muted/80 text-sm leading-relaxed">
                {t("footerCredit")}
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">{t("footerContact")}</h4>
              <ul className="space-y-2 text-muted/80 text-sm">
                <li>{t("navLogin")}</li>
                <li>{t("navEnroll")}</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-muted/80 text-sm">
                <li>{t("pillarUnitBooks")}</li>
                <li>{t("pillarPictureBooks")}</li>
                <li>{t("pillarVideoLessons")}</li>
                <li>{t("pillarPaperDiagnostics")}</li>
                <li>{t("pillarStudyCompanion")}</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-muted/80 text-sm">
                <li>{t("ctaLearnMore")}</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border/60 text-muted/60 text-center text-xs">
            {t("footerCredit")}
            {language === "si" ? " — Kurunegala" : ""}
          </div>
        </div>
      </footer>
    </main>
  );
}