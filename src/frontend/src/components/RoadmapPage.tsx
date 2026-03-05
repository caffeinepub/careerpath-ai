import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  Award,
  BookOpen,
  Building2,
  ChevronLeft,
  ExternalLink,
  FileText,
  GraduationCap,
  IndianRupee,
  ListChecks,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  Trophy,
} from "lucide-react";
import { motion } from "motion/react";
import type { CareerMatch } from "../backend.d";
import { getExtendedProfile } from "../utils/extendedCareerData";

interface RoadmapPageProps {
  match: CareerMatch;
  rank: number;
  onBack: () => void;
  onRetake: () => void;
  onBuildResume: () => void;
}

const SECTIONS = [
  {
    key: "degrees" as const,
    label: "Recommended Degrees",
    icon: GraduationCap,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    description: "Academic qualifications that will set you up for success",
  },
  {
    key: "subjects" as const,
    label: "Key Subjects to Master",
    icon: BookOpen,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    description: "Core subjects and topics you should focus on",
  },
  {
    key: "certifications" as const,
    label: "Professional Certifications",
    icon: Award,
    color: "text-amber-600",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    description: "Industry certifications that boost your credibility",
  },
  {
    key: "actionSteps" as const,
    label: "Action Steps",
    icon: ListChecks,
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    description: "Concrete steps to take right now to move forward",
  },
];

const SKILL_LABELS: Record<string, string> = {
  communication: "Communication",
  analytical: "Analytical",
  creative: "Creative",
  technical: "Technical",
  leadership: "Leadership",
};

const INTEREST_LABELS: Record<string, string> = {
  technology: "Technology",
  arts_design: "Arts & Design",
  business: "Business",
  social_education: "Social & Education",
  science: "Science",
};

const CAREER_EMOJIS: Record<string, string> = {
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

function getCareerEmoji(name: string): string {
  return CAREER_EMOJIS[name] ?? CAREER_EMOJIS.default;
}

function getTopSkills(
  match: CareerMatch,
): Array<{ label: string; value: number }> {
  const skillEntries = Object.entries(match.careerProfile.skillWeights).map(
    ([key, val]) => ({ label: SKILL_LABELS[key] ?? key, value: Number(val) }),
  );
  const interestEntries = Object.entries(
    match.careerProfile.interestWeights,
  ).map(([key, val]) => ({
    label: INTEREST_LABELS[key] ?? key,
    value: Number(val),
  }));
  return [...skillEntries, ...interestEntries]
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);
}

// Portal URL mapping (best-effort)
const PORTAL_URLS: Record<string, string> = {
  "Naukri.com": "https://www.naukri.com",
  LinkedIn: "https://www.linkedin.com/jobs",
  Internshala: "https://internshala.com",
  "Indeed India": "https://www.indeed.co.in",
  "Shine.com": "https://www.shine.com",
  "Kaggle Jobs": "https://www.kaggle.com/jobs",
  AngelList: "https://wellfound.com/jobs",
  "Behance Jobs": "https://www.behance.net/joblist",
  "Dribbble Jobs": "https://dribbble.com/jobs",
  Instahyre: "https://www.instahyre.com",
  TimesJobs: "https://www.timesjobs.com",
  CyberSecJobs: "https://www.cybersecjobs.com",
  "Government Jobs Portal": "https://www.naukri.gov.in",
  UPSC: "https://upsc.gov.in",
  TeacherOn: "https://www.teacheron.com",
};

function getPortalUrl(name: string): string {
  return PORTAL_URLS[name] ?? "#";
}

export function RoadmapPage({
  match,
  rank,
  onBack,
  onRetake,
  onBuildResume,
}: RoadmapPageProps) {
  const { careerProfile, matchPercentage, careerName } = match;
  const { educationalRoadmap } = careerProfile;
  const percentage = Number(matchPercentage);
  const topSkills = getTopSkills(match);
  const extended = getExtendedProfile(careerName);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            data-ocid="roadmap.back_button"
            className="rounded-lg text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="w-4 h-4 mr-1.5" />
            Results
          </Button>

          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary-gradient flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-bold text-sm text-foreground hidden sm:block">
              CareerPath AI
            </span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onRetake}
            data-ocid="roadmap.retake_button"
            className="rounded-lg border-2 text-xs"
          >
            <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
            Retake
          </Button>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-8" data-ocid="roadmap.panel">
        {/* Career header card */}
        <motion.div
          className="mb-8 p-6 rounded-2xl bg-gradient-to-br from-primary/8 to-accent/5 border border-primary/20 relative overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />

          <div className="relative z-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="text-5xl">{getCareerEmoji(careerName)}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <Trophy className="w-4 h-4 text-primary" />
                  <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                    #{rank} Career Match
                  </span>
                  <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
                    {percentage}% Match
                  </Badge>
                  {extended && (
                    <Badge className="bg-success/10 text-success border-success/20 text-xs">
                      Fresher: {extended.salaryIndia.fresher}
                    </Badge>
                  )}
                </div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground">
                  {careerName}
                </h1>
              </div>
            </div>

            <p className="text-foreground/80 leading-relaxed mb-5">
              {careerProfile.description}
            </p>

            {/* Match bar */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-medium text-muted-foreground">
                  Compatibility Score
                </span>
                <span className="text-sm font-bold text-primary">
                  {percentage}%
                </span>
              </div>
              <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Top matching skills */}
            <div>
              <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                Your Key Strengths for This Role
              </p>
              <div className="flex flex-wrap gap-2">
                {topSkills.map((skill) => (
                  <Badge
                    key={skill.label}
                    variant="secondary"
                    className="text-xs rounded-full"
                  >
                    {skill.label}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Salary in India ── */}
        {extended && (
          <motion.div
            className="mb-6 p-6 rounded-2xl border border-emerald-200 bg-emerald-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            data-ocid="roadmap.salary.card"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white shadow-xs">
                <IndianRupee className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h2 className="font-display font-bold text-foreground text-lg">
                  Salary in India
                </h2>
                <p className="text-muted-foreground text-xs">
                  Approximate salary ranges across experience levels
                </p>
              </div>
            </div>
            <Separator className="mb-4 opacity-40" />
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  {
                    level: "Fresher",
                    sublabel: "0–2 years",
                    val: extended.salaryIndia.fresher,
                    emoji: "🌱",
                  },
                  {
                    level: "Mid-Level",
                    sublabel: "3–7 years",
                    val: extended.salaryIndia.mid,
                    emoji: "💼",
                  },
                  {
                    level: "Senior",
                    sublabel: "8+ years",
                    val: extended.salaryIndia.senior,
                    emoji: "🏆",
                  },
                ] as Array<{
                  level: string;
                  sublabel: string;
                  val: string;
                  emoji: string;
                }>
              ).map(({ level, sublabel, val, emoji }) => (
                <div
                  key={level}
                  className="bg-white rounded-xl p-3 text-center border border-emerald-100 shadow-xs"
                >
                  <div className="text-xl mb-1">{emoji}</div>
                  <p className="text-xs font-semibold text-foreground">
                    {level}
                  </p>
                  <p className="text-xs text-muted-foreground mb-1.5">
                    {sublabel}
                  </p>
                  <p className="text-sm font-bold text-emerald-600">{val}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Roadmap sections */}
        <div className="space-y-6">
          {SECTIONS.map((section, sectionIndex) => {
            const items = educationalRoadmap[section.key];
            if (!items || items.length === 0) return null;

            return (
              <motion.div
                key={section.key}
                className={cn(
                  "p-6 rounded-2xl border",
                  section.bgColor,
                  section.borderColor,
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * sectionIndex }}
              >
                {/* Section header */}
                <div className="flex items-start gap-3 mb-4">
                  <div
                    className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
                      "bg-white shadow-xs",
                    )}
                  >
                    <section.icon className={cn("w-5 h-5", section.color)} />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-foreground text-lg">
                      {section.label}
                    </h2>
                    <p className="text-muted-foreground text-xs">
                      {section.description}
                    </p>
                  </div>
                </div>

                <Separator className="mb-4 opacity-40" />

                {/* Items */}
                <ul className="space-y-2">
                  {items.map((item, itemIndex) => (
                    <motion.li
                      key={item}
                      className="flex items-start gap-3 group"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: 0.15 * sectionIndex + itemIndex * 0.05,
                      }}
                    >
                      <div
                        className={cn(
                          "flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5",
                          "bg-white border",
                          section.borderColor,
                        )}
                      >
                        <span
                          className={cn("text-xs font-bold", section.color)}
                        >
                          {itemIndex + 1}
                        </span>
                      </div>
                      <span className="text-sm text-foreground/90 leading-relaxed">
                        {item}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* ── Job Search Guide ── */}
        {extended && (
          <motion.div
            className="mt-6 p-6 rounded-2xl border border-sky-200 bg-sky-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            data-ocid="roadmap.jobsearch.card"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white shadow-xs">
                <Search className="w-5 h-5 text-sky-600" />
              </div>
              <div>
                <h2 className="font-display font-bold text-foreground text-lg">
                  Job Search Guide
                </h2>
                <p className="text-muted-foreground text-xs">
                  Top hiring companies and portals to kickstart your job hunt
                </p>
              </div>
            </div>
            <Separator className="mb-4 opacity-40" />

            {/* Top Companies */}
            <div className="mb-5">
              <div className="flex items-center gap-1.5 mb-3">
                <Building2 className="w-4 h-4 text-sky-600" />
                <h3 className="font-semibold text-sm text-foreground">
                  Top Hiring Companies in India
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {extended.topCompaniesIndia.map((company, i) => (
                  <span
                    key={company}
                    data-ocid={`roadmap.company.item.${i + 1}`}
                    className="inline-flex items-center gap-1 bg-white border border-sky-200 text-sky-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-xs"
                  >
                    {company}
                  </span>
                ))}
              </div>
            </div>

            {/* Job Portals */}
            <div className="mb-5">
              <div className="flex items-center gap-1.5 mb-3">
                <ExternalLink className="w-4 h-4 text-sky-600" />
                <h3 className="font-semibold text-sm text-foreground">
                  Job Portals to Apply
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {extended.jobPortals.map((portal, i) => {
                  const url = getPortalUrl(portal);
                  return (
                    <a
                      key={portal}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-ocid={`roadmap.portal.link.${i + 1}`}
                      className="inline-flex items-center gap-1.5 bg-sky-600 text-white text-xs font-medium px-3 py-1.5 rounded-full hover:bg-sky-700 transition-colors shadow-xs"
                      onClick={(e) => {
                        if (url === "#") e.preventDefault();
                      }}
                    >
                      {portal}
                      <ExternalLink className="w-3 h-3 opacity-70" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Key skills to highlight */}
            <div>
              <div className="flex items-center gap-1.5 mb-3">
                <span className="text-sm">⚡</span>
                <h3 className="font-semibold text-sm text-foreground">
                  Key Skills to Highlight on Your Resume
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.entries(careerProfile.skillWeights)
                  .sort((a, b) => Number(b[1]) - Number(a[1]))
                  .map(([key]) => (
                    <Badge
                      key={key}
                      variant="secondary"
                      className="text-xs bg-white border-sky-200 text-sky-700"
                    >
                      {SKILL_LABELS[key] ?? key}
                    </Badge>
                  ))}
                {educationalRoadmap.subjects.slice(0, 3).map((sub) => (
                  <Badge
                    key={sub}
                    variant="outline"
                    className="text-xs border-sky-200 text-sky-700"
                  >
                    {sub}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Tamil Nadu College Recommendations ── */}
        {extended && extended.tamilNaduColleges.length > 0 && (
          <motion.div
            className="mt-6 p-6 rounded-2xl border border-orange-200 bg-orange-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            data-ocid="roadmap.colleges.card"
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white shadow-xs">
                <MapPin className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h2 className="font-display font-bold text-foreground text-lg">
                  Recommended Colleges in Tamil Nadu
                </h2>
                <p className="text-muted-foreground text-xs">
                  Top institutions in Tamil Nadu for {careerName}
                </p>
              </div>
            </div>
            <Separator className="mb-4 opacity-40" />
            <ul className="space-y-2">
              {extended.tamilNaduColleges.map((college, i) => (
                <motion.li
                  key={college}
                  data-ocid={`roadmap.college.item.${i + 1}`}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                >
                  <div className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 bg-white border border-orange-200">
                    <span className="text-xs font-bold text-orange-600">
                      {i + 1}
                    </span>
                  </div>
                  <span className="text-sm text-foreground/90 leading-relaxed">
                    {college}
                  </span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* CTA section */}
        <motion.div
          className="mt-10 p-6 rounded-2xl bg-primary/5 border border-primary/15 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="font-display font-bold text-xl text-foreground mb-2">
            Ready to Start Your Journey?
          </h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
            Build your resume or explore other career paths. Every great career
            starts with a single step.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              onClick={onBack}
              variant="outline"
              data-ocid="roadmap.back_results_button"
              className="rounded-xl border-2 px-6"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              View Other Careers
            </Button>
            <Button
              onClick={onBuildResume}
              data-ocid="roadmap.build_resume_button"
              className="rounded-xl bg-accent text-accent-foreground hover:bg-accent/90 px-6"
            >
              <FileText className="w-4 h-4 mr-2" />
              Build My Resume
            </Button>
            <Button
              onClick={onRetake}
              data-ocid="roadmap.retake_button"
              className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-6"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Retake Assessment
            </Button>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-10 pb-8 text-center text-xs text-muted-foreground">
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
      </div>
    </div>
  );
}
