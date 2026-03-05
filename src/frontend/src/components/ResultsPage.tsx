import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ChevronRight,
  GitCompare,
  RefreshCw,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { CareerMatch } from "../backend.d";
import { useLanguage } from "../context/LanguageContext";
import { getExtendedProfile } from "../utils/extendedCareerData";
import type { DomainScores } from "../utils/scoringEngine";
import { t } from "../utils/translations";
import { CareerComparisonModal } from "./CareerComparisonModal";
import { LanguageToggle } from "./LanguageToggle";
import { SkillRadarChart } from "./SkillRadarChart";

interface ResultsPageProps {
  matches: CareerMatch[];
  scores: DomainScores;
  onViewRoadmap: (match: CareerMatch) => void;
  onRetake: () => void;
}

function getMatchColorClass(percentage: number): string {
  if (percentage >= 80) return "match-high";
  if (percentage >= 55) return "match-medium";
  return "match-low";
}

function getMatchLabel(
  percentage: number,
  lang: "en" | "ta",
): { label: string; color: string } {
  if (percentage >= 80)
    return { label: t("results.excellent_match", lang), color: "text-success" };
  if (percentage >= 55)
    return { label: t("results.good_match", lang), color: "text-warning" };
  return { label: t("results.moderate_match", lang), color: "text-orange-500" };
}

function getMatchBadgeVariant(rank: number): string {
  if (rank === 1)
    return "bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-0";
  if (rank === 2)
    return "bg-gradient-to-r from-slate-300 to-slate-400 text-slate-800 border-0";
  if (rank === 3)
    return "bg-gradient-to-r from-amber-600 to-amber-700 text-white border-0";
  return "bg-muted text-muted-foreground border-border";
}

const CAREER_ICONS: Record<string, string> = {
  default: "💼",
  "Software Engineer": "💻",
  "Data Scientist": "📊",
  "UX/UI Designer": "🎨",
  "Product Manager": "🚀",
  "Business Analyst": "📈",
  Doctor: "⚕️",
  "Teacher / Educator": "📚",
  Teacher: "📚",
  "Mechanical Engineer": "⚙️",
  "Graphic Designer": "✏️",
  "Marketing Manager": "📣",
  "Financial Analyst": "💰",
  Nurse: "🏥",
  "Cybersecurity Analyst": "🔒",
  "AI Engineer": "🤖",
  "Environmental Scientist": "🌱",
};

function getCareerIcon(name: string): string {
  return CAREER_ICONS[name] ?? CAREER_ICONS.default;
}

export function ResultsPage({
  matches,
  scores,
  onViewRoadmap,
  onRetake,
}: ResultsPageProps) {
  const { lang } = useLanguage();
  const [compareList, setCompareList] = useState<Set<string>>(new Set());
  const [compareOpen, setCompareOpen] = useState(false);

  function toggleCompare(careerName: string) {
    setCompareList((prev) => {
      const next = new Set(prev);
      if (next.has(careerName)) {
        next.delete(careerName);
      } else {
        if (next.size < 2) {
          next.add(careerName);
        }
      }
      return next;
    });
  }

  const compareMatches = matches.filter((m) => compareList.has(m.careerName));

  const tamilFontStyle =
    lang === "ta" ? { fontFamily: "'Noto Sans Tamil', sans-serif" } : undefined;

  const tamilDisplayFontStyle =
    lang === "ta"
      ? { fontFamily: "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif" }
      : undefined;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary-gradient flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-bold text-sm text-foreground">
              {t("app.name", lang)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {compareList.size === 2 && (
              <Button
                size="sm"
                onClick={() => setCompareOpen(true)}
                data-ocid="results.compare_button"
                className="rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 text-xs"
              >
                <GitCompare className="w-3.5 h-3.5 mr-1.5" />
                <span style={tamilFontStyle}>{t("results.compare", lang)}</span>{" "}
                ({compareList.size})
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={onRetake}
              data-ocid="results.retake_button"
              className="rounded-lg border-2 text-xs"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              <span style={tamilFontStyle}>{t("results.retake", lang)}</span>
            </Button>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Hero result banner */}
        <motion.div
          className="mb-6 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            <span style={tamilFontStyle}>
              {t("results.assessment_complete", lang)}
            </span>
          </div>
          <h1
            className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3"
            style={tamilDisplayFontStyle}
          >
            {t("results.your_matches", lang)}
          </h1>
          <p
            className="text-muted-foreground max-w-md mx-auto"
            style={tamilFontStyle}
          >
            {t("results.based_on", lang)} {matches.length}{" "}
            {t("results.career_matches", lang)}
          </p>
        </motion.div>

        {/* Skill Radar Chart */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
        >
          <SkillRadarChart scores={scores} />
        </motion.div>

        {/* Compare hint */}
        <motion.div
          className="mb-5 flex items-center gap-2 text-xs text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <GitCompare className="w-3.5 h-3.5 flex-shrink-0" />
          <span style={tamilFontStyle}>{t("results.compare_hint", lang)}</span>
        </motion.div>

        {/* Top match highlight */}
        {matches[0] && (
          <motion.div
            className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-primary/8 via-primary/5 to-accent/8 border border-primary/20 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="absolute top-3 right-3">
              <Star className="w-5 h-5 text-primary fill-primary/30" />
            </div>
            <div className="flex items-start gap-4">
              <div className="text-4xl">
                {getCareerIcon(matches[0].careerName)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className="text-xs font-semibold text-primary uppercase tracking-wide"
                    style={tamilFontStyle}
                  >
                    {t("results.best_match", lang)}
                  </span>
                  <Badge
                    className="bg-primary/10 text-primary border-primary/20 text-xs"
                    style={tamilFontStyle}
                  >
                    {Number(matches[0].matchPercentage)}%{" "}
                    {t("results.compatible", lang)}
                  </Badge>
                  {(() => {
                    const ext = getExtendedProfile(matches[0].careerName);
                    return ext ? (
                      <Badge className="bg-success/10 text-success border-success/20 text-xs">
                        {t("results.fresher", lang)}: {ext.salaryIndia.fresher}
                      </Badge>
                    ) : null;
                  })()}
                </div>
                <h2 className="font-display text-xl font-bold text-foreground">
                  {matches[0].careerName}
                </h2>
                <p className="text-muted-foreground text-sm mt-1 line-clamp-2">
                  {matches[0].careerProfile.description}
                </p>
                <Button
                  size="sm"
                  onClick={() => onViewRoadmap(matches[0])}
                  data-ocid="results.view_roadmap_button.1"
                  className="mt-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-xs"
                >
                  <span style={tamilFontStyle}>
                    {t("results.view_full_roadmap", lang)}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* All career match cards */}
        <div className="space-y-4">
          {matches.map((match, index) => {
            const percentage = Number(match.matchPercentage);
            const { label, color } = getMatchLabel(percentage, lang);
            const colorClass = getMatchColorClass(percentage);
            const rank = index + 1;
            const ocidIndex = index + 1;
            const isSelected = compareList.has(match.careerName);
            const ext = getExtendedProfile(match.careerName);

            return (
              <motion.div
                key={match.careerName}
                data-ocid={`results.card.${ocidIndex}`}
                className={cn(
                  "p-5 rounded-2xl border bg-card career-card-hover shadow-card cursor-pointer transition-colors",
                  isSelected ? "border-accent/60 bg-accent/5" : "border-border",
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => onViewRoadmap(match)}
              >
                <div className="flex items-start gap-4">
                  {/* Rank + icon */}
                  <div className="flex-shrink-0 flex flex-col items-center gap-1.5">
                    <div className="text-3xl">
                      {getCareerIcon(match.careerName)}
                    </div>
                    <Badge
                      className={cn(
                        "text-xs px-1.5 py-0",
                        getMatchBadgeVariant(rank),
                      )}
                    >
                      #{rank}
                    </Badge>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1 flex-wrap">
                      <h3 className="font-display font-bold text-lg text-foreground">
                        {match.careerName}
                      </h3>
                      <div className="flex items-center gap-2">
                        {ext && (
                          <Badge className="bg-success/10 text-success border-success/20 text-xs">
                            {ext.salaryIndia.fresher}
                          </Badge>
                        )}
                        <span className={cn("text-sm font-semibold", color)}>
                          {percentage}%
                        </span>
                      </div>
                    </div>

                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                      {match.careerProfile.description}
                    </p>

                    {/* Match bar */}
                    <div className="mb-3">
                      <div className="flex justify-between items-center mb-1">
                        <span
                          className="text-xs text-muted-foreground"
                          style={tamilFontStyle}
                        >
                          {label}
                        </span>
                        <span className="text-xs font-medium text-foreground">
                          {percentage}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className={cn("h-full rounded-full", colorClass)}
                          initial={{ width: "0%" }}
                          animate={{ width: `${percentage}%` }}
                          transition={{
                            duration: 0.6,
                            delay: 0.2 + index * 0.1,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>

                    {/* Tags + actions */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {match.careerProfile.educationalRoadmap.degrees
                        .slice(0, 2)
                        .map((deg) => (
                          <Badge
                            key={deg}
                            variant="secondary"
                            className="text-xs py-0.5"
                          >
                            {deg}
                          </Badge>
                        ))}
                      <div className="ml-auto flex items-center gap-1">
                        <Button
                          variant={isSelected ? "default" : "outline"}
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(match.careerName);
                          }}
                          data-ocid={`results.compare_toggle.${ocidIndex}`}
                          className={cn(
                            "text-xs h-7 px-2 rounded-lg",
                            isSelected
                              ? "bg-accent text-accent-foreground hover:bg-accent/90 border-0"
                              : "border-accent/40 text-accent hover:bg-accent/5",
                          )}
                        >
                          <GitCompare className="w-3 h-3 mr-0.5" />
                          <span style={tamilFontStyle}>
                            {isSelected
                              ? t("results.added", lang)
                              : t("results.compare", lang)}
                          </span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onViewRoadmap(match);
                          }}
                          data-ocid={`results.view_roadmap_button.${ocidIndex}`}
                          className="text-xs text-primary hover:text-primary/80 hover:bg-primary/5 h-7 px-2 rounded-lg"
                        >
                          <span style={tamilFontStyle}>
                            {t("results.view_roadmap", lang)}
                          </span>
                          <ChevronRight className="w-3 h-3 ml-0.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Compare CTA */}
        {compareList.size === 2 && (
          <motion.div
            className="mt-5 p-4 rounded-2xl border border-accent/30 bg-accent/5 flex items-center justify-between gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p
              className="text-sm text-foreground font-medium"
              style={tamilFontStyle}
            >
              {t("results.selected_compare", lang)}
            </p>
            <Button
              size="sm"
              onClick={() => setCompareOpen(true)}
              data-ocid="results.open_compare_button"
              className="rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 text-xs flex-shrink-0"
            >
              <GitCompare className="w-3.5 h-3.5 mr-1.5" />
              <span style={tamilFontStyle}>
                {t("results.compare_now", lang)}
              </span>
            </Button>
          </motion.div>
        )}

        {/* Retake CTA */}
        <motion.div
          className="mt-10 text-center pb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <p
            className="text-muted-foreground text-sm mb-4"
            style={tamilFontStyle}
          >
            {t("results.not_expected", lang)}
          </p>
          <Button
            variant="outline"
            onClick={onRetake}
            data-ocid="results.retake_cta_button"
            className="rounded-xl border-2 px-6"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            <span style={tamilFontStyle}>
              {t("results.retake_assessment", lang)}
            </span>
          </Button>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="px-6 py-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with{" "}
          <span className="text-red-400">♥</span> using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>

      {/* Comparison Modal */}
      <CareerComparisonModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        careers={compareMatches}
      />
    </div>
  );
}
