import { cn } from "@/lib/utils";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useLanguage } from "../context/LanguageContext";
import type { DomainScores } from "../utils/scoringEngine";
import { t } from "../utils/translations";

interface SkillRadarChartProps {
  scores: DomainScores;
  className?: string;
}

interface RadarDataPoint {
  skill: string;
  score: number;
  fullMark: number;
}

const SKILL_DISPLAY: Array<{
  key: keyof Pick<
    DomainScores,
    "technical" | "analytical" | "creative" | "communication" | "leadership"
  >;
  enLabel: string;
  taLabel: string;
  translationKey: string;
}> = [
  {
    key: "technical",
    enLabel: "Technical",
    taLabel: "தொழில்நுட்பம்",
    translationKey: "skill.technical",
  },
  {
    key: "analytical",
    enLabel: "Analytical",
    taLabel: "பகுப்பாய்வு",
    translationKey: "skill.analytical",
  },
  {
    key: "creative",
    enLabel: "Creative",
    taLabel: "படைப்பாற்றல்",
    translationKey: "skill.creative",
  },
  {
    key: "communication",
    enLabel: "Communication",
    taLabel: "தொடர்பு",
    translationKey: "skill.communication",
  },
  {
    key: "leadership",
    enLabel: "Leadership",
    taLabel: "தலைமை",
    translationKey: "skill.leadership",
  },
];

function CustomTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number; payload: RadarDataPoint }>;
}) {
  if (!active || !payload || !payload.length) return null;
  const data = payload[0];
  return (
    <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-card text-xs">
      <p
        className="font-semibold text-foreground"
        style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
      >
        {data.payload.skill}
      </p>
      <p className="text-primary font-bold">{Math.round(data.value)}%</p>
    </div>
  );
}

export function SkillRadarChart({ scores, className }: SkillRadarChartProps) {
  const { lang } = useLanguage();

  const data: RadarDataPoint[] = SKILL_DISPLAY.map(
    ({ key, enLabel, taLabel }) => ({
      skill: lang === "ta" ? taLabel : enLabel,
      score: Math.round(scores[key]),
      fullMark: 100,
    }),
  );

  // Determine the top skill
  const topSkill = SKILL_DISPLAY.reduce((max, cur) =>
    scores[cur.key] > scores[max.key] ? cur : max,
  );

  const topSkillLabel = lang === "ta" ? topSkill.taLabel : topSkill.enLabel;

  return (
    <div
      className={cn(
        "p-5 rounded-2xl border border-border bg-card shadow-card",
        className,
      )}
      data-ocid="results.radar.card"
    >
      <div className="mb-3">
        <h3
          className="font-display font-bold text-foreground text-base"
          style={{
            fontFamily:
              lang === "ta"
                ? "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif"
                : undefined,
          }}
        >
          {t("radar.title", lang)}
        </h3>
        <p
          className="text-muted-foreground text-xs mt-0.5"
          style={{
            fontFamily:
              lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
          }}
        >
          {t("radar.top_strength", lang)}:{" "}
          <span
            className="text-primary font-semibold"
            style={{
              fontFamily:
                lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
            }}
          >
            {topSkillLabel}
          </span>
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <RadarChart
          data={data}
          margin={{ top: 10, right: 20, bottom: 10, left: 20 }}
        >
          <PolarGrid stroke="oklch(0.88 0.015 255)" strokeOpacity={0.5} />
          <PolarAngleAxis
            dataKey="skill"
            tick={{
              fill: "oklch(0.45 0.02 255)",
              fontSize: lang === "ta" ? 10 : 11,
              fontWeight: 500,
              fontFamily:
                lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
            }}
          />
          <Radar
            name="Your Skills"
            dataKey="score"
            stroke="oklch(0.28 0.09 255)"
            fill="oklch(0.28 0.09 255)"
            fillOpacity={0.18}
            strokeWidth={2}
            dot={{ r: 4, fill: "oklch(0.28 0.09 255)", strokeWidth: 0 }}
          />
          <Tooltip content={<CustomTooltip />} />
        </RadarChart>
      </ResponsiveContainer>

      {/* Score pills */}
      <div className="flex flex-wrap gap-2 mt-2">
        {SKILL_DISPLAY.map(({ key, enLabel, taLabel }) => {
          const val = Math.round(scores[key]);
          const isTop = key === topSkill.key;
          const label = lang === "ta" ? taLabel : enLabel;
          return (
            <div
              key={key}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                isTop
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "bg-muted text-muted-foreground border border-border",
              )}
            >
              <span
                className={cn(
                  "w-1.5 h-1.5 rounded-full",
                  isTop ? "bg-primary" : "bg-muted-foreground/40",
                )}
              />
              <span
                style={{
                  fontFamily:
                    lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
                }}
              >
                {label}
              </span>
              <span className="font-bold">{val}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
