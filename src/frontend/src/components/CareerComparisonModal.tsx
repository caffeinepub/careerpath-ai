import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Building2, GraduationCap, IndianRupee, Star, X } from "lucide-react";
import type { CareerMatch } from "../backend.d";
import type { ExtendedCareerProfile } from "../utils/extendedCareerData";
import { getExtendedProfile } from "../utils/extendedCareerData";

interface CareerComparisonModalProps {
  open: boolean;
  onClose: () => void;
  careers: CareerMatch[];
}

const CAREER_EMOJIS: Record<string, string> = {
  default: "💼",
  "Software Engineer": "💻",
  "Data Scientist": "📊",
  "UX/UI Designer": "🎨",
  "Product Manager": "🚀",
  "Business Analyst": "📈",
  "Graphic Designer": "✏️",
  "Marketing Manager": "📣",
  "Cybersecurity Analyst": "🔒",
  "Environmental Scientist": "🌱",
  "Teacher / Educator": "📚",
};

const SKILL_LABELS: Record<string, string> = {
  communication: "Communication",
  analytical: "Analytical",
  creative: "Creative",
  technical: "Technical",
  leadership: "Leadership",
};

function getTopSkillLabels(profile: ExtendedCareerProfile): string[] {
  return Object.entries(profile.skillWeights)
    .sort((a, b) => Number(b[1]) - Number(a[1]))
    .slice(0, 3)
    .map(([k]) => SKILL_LABELS[k] ?? k);
}

interface CompareColumnProps {
  match: CareerMatch;
  extended: ExtendedCareerProfile | undefined;
  isWinner: boolean;
}

function CompareColumn({ match, extended, isWinner }: CompareColumnProps) {
  const pct = Number(match.matchPercentage);
  const emoji = CAREER_EMOJIS[match.careerName] ?? CAREER_EMOJIS.default;

  return (
    <div
      className={cn(
        "flex-1 min-w-0 rounded-xl border p-4 space-y-4 transition-all",
        isWinner
          ? "border-primary/40 bg-primary/5 shadow-card"
          : "border-border bg-card",
      )}
    >
      {/* Header */}
      <div className="text-center">
        {isWinner && (
          <div className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-2 py-0.5 rounded-full mb-2">
            <Star className="w-3 h-3 fill-primary" />
            Better Match
          </div>
        )}
        <div className="text-3xl mb-1">{emoji}</div>
        <h3 className="font-display font-bold text-sm text-foreground leading-tight">
          {match.careerName}
        </h3>
        <Badge className="mt-1 bg-primary/10 text-primary border-primary/20 text-xs">
          {pct}% Match
        </Badge>
      </div>

      {/* Match bar */}
      <div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Salary */}
      {extended && (
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            <IndianRupee className="w-3.5 h-3.5" />
            Salary in India
          </div>
          <div className="space-y-1.5">
            {(
              [
                { label: "Fresher", val: extended.salaryIndia.fresher },
                { label: "Mid-Level", val: extended.salaryIndia.mid },
                { label: "Senior", val: extended.salaryIndia.senior },
              ] as Array<{ label: string; val: string }>
            ).map(({ label, val }) => (
              <div
                key={label}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-xs text-muted-foreground">{label}</span>
                <span className="text-xs font-semibold text-foreground bg-muted px-2 py-0.5 rounded-md">
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Degrees */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          <GraduationCap className="w-3.5 h-3.5" />
          Recommended Degrees
        </div>
        <ul className="space-y-1">
          {match.careerProfile.educationalRoadmap.degrees
            .slice(0, 3)
            .map((deg) => (
              <li
                key={deg}
                className="text-xs text-foreground/80 flex items-start gap-1.5"
              >
                <span className="text-primary mt-0.5 flex-shrink-0">•</span>
                {deg}
              </li>
            ))}
        </ul>
      </div>

      {/* Top Skills */}
      <div>
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Top Skills Required
        </div>
        <div className="flex flex-wrap gap-1.5">
          {extended
            ? getTopSkillLabels(extended).map((s) => (
                <Badge
                  key={s}
                  variant="secondary"
                  className="text-xs px-2 py-0.5"
                >
                  {s}
                </Badge>
              ))
            : Object.entries(match.careerProfile.skillWeights)
                .sort((a, b) => Number(b[1]) - Number(a[1]))
                .slice(0, 3)
                .map(([k]) => (
                  <Badge
                    key={k}
                    variant="secondary"
                    className="text-xs px-2 py-0.5"
                  >
                    {SKILL_LABELS[k] ?? k}
                  </Badge>
                ))}
        </div>
      </div>

      {/* Companies */}
      {extended && (
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
            <Building2 className="w-3.5 h-3.5" />
            Top Companies
          </div>
          <div className="flex flex-wrap gap-1">
            {extended.topCompaniesIndia.slice(0, 5).map((c) => (
              <span
                key={c}
                className="text-xs bg-secondary text-secondary-foreground px-1.5 py-0.5 rounded"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function CareerComparisonModal({
  open,
  onClose,
  careers,
}: CareerComparisonModalProps) {
  if (careers.length < 2) return null;

  const [a, b] = careers;
  const extA = getExtendedProfile(a.careerName);
  const extB = getExtendedProfile(b.careerName);
  const aWins = Number(a.matchPercentage) >= Number(b.matchPercentage);

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        data-ocid="comparison.dialog"
      >
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-display text-xl font-bold text-foreground">
              Career Comparison
            </DialogTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-ocid="comparison.close_button"
              className="h-8 w-8 rounded-lg -mr-2"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            Side-by-side comparison of your selected career paths
          </p>
        </DialogHeader>

        <div className="flex flex-col sm:flex-row gap-4 mt-2">
          <CompareColumn match={a} extended={extA} isWinner={aWins} />
          <div className="hidden sm:flex flex-col items-center justify-center gap-2 text-muted-foreground/30 text-xl font-bold select-none">
            VS
          </div>
          <CompareColumn match={b} extended={extB} isWinner={!aWins} />
        </div>

        <div className="mt-4 flex justify-end">
          <Button
            variant="outline"
            onClick={onClose}
            data-ocid="comparison.cancel_button"
            className="rounded-xl border-2"
          >
            Close Comparison
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
