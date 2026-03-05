import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BookOpen,
  Brain,
  ChevronRight,
  MapPin,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { t } from "../utils/translations";
import { LanguageToggle } from "./LanguageToggle";

interface LandingPageProps {
  onStart: () => void;
  userName?: string;
}

export function LandingPage({ onStart, userName }: LandingPageProps) {
  const { lang } = useLanguage();

  const features = [
    {
      icon: Brain,
      title: t("feature.ai_matching", lang),
      description:
        lang === "ta"
          ? "நமது மதிப்பெண் இயந்திரம் உங்கள் திறன் சுயவிவரம் மற்றும் ஆர்வங்களை பகுப்பாய்வு செய்து சிறந்த தொழில் பாதைகளை கண்டறிகிறது."
          : "Our scoring engine analyzes your unique skill profile and interests to find the best-fit career paths.",
    },
    {
      icon: Target,
      title: t("feature.skill_assessment", lang),
      description:
        lang === "ta"
          ? "தொடர்பு, பகுப்பாய்வு, படைப்பாற்றல், தொழில்நுட்பம் மற்றும் தலைமை துறைகளில் கேள்விகளுக்கு பதிலளிக்கவும்."
          : "Answer targeted questions across communication, analytical, creative, technical, and leadership domains.",
    },
    {
      icon: MapPin,
      title: t("feature.roadmap", lang),
      description:
        lang === "ta"
          ? "உங்கள் தொழிலுக்கான பட்டங்கள், சான்றிதழ்கள் மற்றும் நடவடிக்கை படிகளுடன் தனிப்பட்ட திட்டம் பெறுங்கள்."
          : "Get a personalized step-by-step plan with degrees, certifications, and action steps for your career.",
    },
    {
      icon: TrendingUp,
      title: t("feature.insights", lang),
      description:
        lang === "ta"
          ? "விரிவான விளக்கங்களுடன் பொருந்தும் மதிப்பெண் வரிசையில் உங்கள் சிறந்த 5 தொழில் பொருத்தங்களை கண்டறியுங்கள்."
          : "Discover your top 5 career matches ranked by compatibility score with detailed descriptions.",
    },
  ];

  const journeySteps = [
    {
      step: "01",
      icon: BookOpen,
      titleKey: "landing.step1_title",
      descKey: "landing.step1_desc",
    },
    {
      step: "02",
      icon: Brain,
      titleKey: "landing.step2_title",
      descKey: "landing.step2_desc",
    },
    {
      step: "03",
      icon: MapPin,
      titleKey: "landing.step3_title",
      descKey: "landing.step3_desc",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="relative z-10 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary-gradient flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-lg text-foreground">
            {t("app.name", lang)}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {userName && (
            <span className="text-xs text-muted-foreground hidden sm:block">
              {t("header.logged_in_as", lang)}:{" "}
              <strong className="text-foreground">{userName}</strong>
            </span>
          )}
          <LanguageToggle />
          <Badge
            variant="outline"
            className="text-xs font-medium border-accent/30 text-accent"
            style={{
              fontFamily:
                lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
            }}
          >
            {t("general.free_assessment", lang)}
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col items-center justify-center px-6 py-16 overflow-hidden min-h-[70vh]">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-career-bg.dim_1400x700.jpg')",
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 hero-overlay" />

        {/* Floating decoration elements */}
        <div className="absolute top-20 left-10 w-40 h-40 rounded-full opacity-10 bg-accent blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-20 right-10 w-60 h-60 rounded-full opacity-10 bg-primary blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="mb-6 bg-white/10 border-white/20 text-white backdrop-blur-sm">
              <Sparkles className="w-3 h-3 mr-1.5" />
              <span
                style={{
                  fontFamily:
                    lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
                }}
              >
                {t("general.ai_powered", lang)}
              </span>
            </Badge>
          </motion.div>

          <motion.h1
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontFamily:
                lang === "ta"
                  ? "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif"
                  : undefined,
            }}
          >
            {lang === "ta" ? (
              <>
                உங்கள்{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-300">
                  சரியான தொழில்
                </span>{" "}
                பாதை
              </>
            ) : (
              <>
                Discover Your{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-teal-300">
                  Perfect Career
                </span>{" "}
                Path
              </>
            )}
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontFamily:
                lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
            }}
          >
            {t("landing.hero_subtitle", lang)}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Button
              size="lg"
              onClick={onStart}
              data-ocid="landing.primary_button"
              className="bg-gradient-to-r from-cyan-500 to-teal-500 hover:from-cyan-400 hover:to-teal-400 text-white border-0 shadow-lg px-8 py-6 text-lg font-semibold rounded-2xl glow-teal transition-all duration-300 hover:scale-105"
            >
              <span
                style={{
                  fontFamily:
                    lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
                }}
              >
                {t("landing.start_assessment", lang)}
              </span>
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
            <p
              className="text-white/60 text-sm"
              style={{
                fontFamily:
                  lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
              }}
            >
              {t("landing.no_signup", lang)} · {t("landing.takes_time", lang)}
            </p>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          className="relative z-10 mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {[
            {
              value: "50+",
              label: lang === "ta" ? "தொழில் பாதைகள்" : "Career Paths",
            },
            {
              value: "2 min",
              label: lang === "ta" ? "மதிப்பீட்டு நேரம்" : "Assessment Time",
            },
            {
              value: "95%",
              label: lang === "ta" ? "துல்லியம்" : "Accuracy Rate",
            },
            {
              value: "10k+",
              label: lang === "ta" ? "மாணவர்கள்" : "Students Guided",
            },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-display text-2xl md:text-3xl font-bold text-white">
                {stat.value}
              </div>
              <div
                className="text-white/60 text-sm mt-1"
                style={{
                  fontFamily:
                    lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="px-6 py-20 bg-background">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4"
              style={{
                fontFamily:
                  lang === "ta"
                    ? "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif"
                    : undefined,
              }}
            >
              {t("landing.how_works", lang)}
            </h2>
            <p
              className="text-muted-foreground text-lg max-w-xl mx-auto"
              style={{
                fontFamily:
                  lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
              }}
            >
              {t("landing.how_subtitle", lang)}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="flex gap-4 p-6 rounded-2xl border border-border bg-card career-card-hover shadow-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3
                    className="font-semibold text-foreground mb-1"
                    style={{
                      fontFamily:
                        lang === "ta"
                          ? "'Noto Sans Tamil', sans-serif"
                          : undefined,
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="text-muted-foreground text-sm leading-relaxed"
                    style={{
                      fontFamily:
                        lang === "ta"
                          ? "'Noto Sans Tamil', sans-serif"
                          : undefined,
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works steps */}
      <section className="px-6 py-16 bg-muted/40">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2
              className="font-display text-2xl md:text-3xl font-bold text-foreground mb-3"
              style={{
                fontFamily:
                  lang === "ta"
                    ? "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif"
                    : undefined,
              }}
            >
              {t("landing.journey_title", lang)}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {journeySteps.map((item, i) => (
              <motion.div
                key={item.step}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 font-display text-xs font-bold bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center">
                    {i + 1}
                  </span>
                </div>
                <h3
                  className="font-semibold text-foreground mb-2"
                  style={{
                    fontFamily:
                      lang === "ta"
                        ? "'Noto Sans Tamil', sans-serif"
                        : undefined,
                  }}
                >
                  {t(item.titleKey, lang)}
                </h3>
                <p
                  className="text-muted-foreground text-sm"
                  style={{
                    fontFamily:
                      lang === "ta"
                        ? "'Noto Sans Tamil', sans-serif"
                        : undefined,
                  }}
                >
                  {t(item.descKey, lang)}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Button
              size="lg"
              onClick={onStart}
              data-ocid="landing.primary_button"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-card-hover"
            >
              <span
                style={{
                  fontFamily:
                    lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
                }}
              >
                {t("landing.begin_assessment", lang)}
              </span>
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border bg-background">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary-gradient flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              {t("app.name", lang)}
            </span>
          </div>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Users className="w-3.5 h-3.5" />
            <span>
              © {new Date().getFullYear()}. {t("general.built_with", lang)}{" "}
              <span className="text-red-500">♥</span> using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
