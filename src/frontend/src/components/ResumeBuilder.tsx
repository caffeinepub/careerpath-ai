import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ChevronLeft, FileText, Printer, Sparkles, User } from "lucide-react";
import { useMemo, useState } from "react";
import type { CareerMatch } from "../backend.d";
import type { DomainScores } from "../utils/scoringEngine";

interface ResumeBuilderProps {
  match: CareerMatch;
  scores: DomainScores;
  onBack: () => void;
}

interface ResumeFormData {
  fullName: string;
  email: string;
  phone: string;
  collegeName: string;
  degree: string;
  graduationYear: string;
  linkedinUrl: string;
  careerObjective: string;
  skills: string;
}

const SKILL_LABELS: Record<string, string> = {
  communication: "Communication",
  analytical: "Analytical Thinking",
  creative: "Creative Problem Solving",
  technical: "Technical Proficiency",
  leadership: "Leadership",
  technology: "Technology",
  arts_design: "Arts & Design",
  business: "Business Acumen",
  social_education: "Teaching & Mentoring",
  science: "Scientific Research",
};

function getTopSkillsFromScores(scores: DomainScores): string[] {
  const skillDomains: Array<keyof DomainScores> = [
    "technical",
    "analytical",
    "creative",
    "communication",
    "leadership",
  ];
  return skillDomains
    .map((k) => ({ key: k, val: scores[k] }))
    .sort((a, b) => b.val - a.val)
    .slice(0, 4)
    .map(({ key }) => SKILL_LABELS[key] ?? key);
}

function generateObjective(careerName: string, topSkills: string[]): string {
  const skill1 = topSkills[0] ?? "analytical";
  const skill2 = topSkills[1] ?? "communication";
  return `A motivated and driven final-year student seeking a challenging role as a ${careerName}. Equipped with strong ${skill1.toLowerCase()} and ${skill2.toLowerCase()} skills, I aim to contribute meaningfully to a dynamic organization while growing professionally in the field of ${careerName.toLowerCase()}.`;
}

export function ResumeBuilder({ match, scores, onBack }: ResumeBuilderProps) {
  const topSkills = useMemo(() => getTopSkillsFromScores(scores), [scores]);
  const defaultObjective = useMemo(
    () => generateObjective(match.careerName, topSkills),
    [match.careerName, topSkills],
  );

  const degree =
    match.careerProfile.educationalRoadmap.degrees[0] ?? "B.Sc. / B.E.";

  const [form, setForm] = useState<ResumeFormData>({
    fullName: "",
    email: "",
    phone: "",
    collegeName: "",
    degree,
    graduationYear: new Date().getFullYear().toString(),
    linkedinUrl: "",
    careerObjective: defaultObjective,
    skills: topSkills.join(", "),
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            data-ocid="resume.back_button"
            className="rounded-lg text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="w-4 h-4 mr-1.5" />
            Back to Roadmap
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary-gradient flex items-center justify-center">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
            <span className="font-display font-bold text-sm text-foreground hidden sm:block">
              Resume Builder
            </span>
          </div>
          <Button
            size="sm"
            onClick={() => window.print()}
            data-ocid="resume.print_button"
            className="rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-xs"
          >
            <Printer className="w-3.5 h-3.5 mr-1.5" />
            Print Resume
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-xs font-medium mb-3">
            <FileText className="w-3.5 h-3.5" />
            Auto-generated for {match.careerName}
          </div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
            Build Your Resume
          </h1>
          <p className="text-muted-foreground text-sm">
            Fill in your details below. Your career objective and skills are
            pre-filled based on your assessment results.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="space-y-5 print:hidden">
            <div className="p-5 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-4 h-4 text-primary" />
                <h2 className="font-display font-bold text-base text-foreground">
                  Personal Information
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fullName" className="text-xs font-medium">
                    Full Name *
                  </Label>
                  <Input
                    id="fullName"
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Arun Kumar S"
                    data-ocid="resume.fullname_input"
                    className="mt-1 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="email" className="text-xs font-medium">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      data-ocid="resume.email_input"
                      className="mt-1 rounded-lg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-xs font-medium">
                      Phone *
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      data-ocid="resume.phone_input"
                      className="mt-1 rounded-lg"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="linkedinUrl" className="text-xs font-medium">
                    LinkedIn URL (optional)
                  </Label>
                  <Input
                    id="linkedinUrl"
                    name="linkedinUrl"
                    value={form.linkedinUrl}
                    onChange={handleChange}
                    placeholder="linkedin.com/in/yourname"
                    data-ocid="resume.linkedin_input"
                    className="mt-1 rounded-lg"
                  />
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">🎓</span>
                <h2 className="font-display font-bold text-base text-foreground">
                  Education
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="collegeName" className="text-xs font-medium">
                    College / University Name *
                  </Label>
                  <Input
                    id="collegeName"
                    name="collegeName"
                    value={form.collegeName}
                    onChange={handleChange}
                    placeholder="e.g. Anna University"
                    data-ocid="resume.college_input"
                    className="mt-1 rounded-lg"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="degree" className="text-xs font-medium">
                      Degree
                    </Label>
                    <Input
                      id="degree"
                      name="degree"
                      value={form.degree}
                      onChange={handleChange}
                      placeholder="B.E. / B.Sc."
                      data-ocid="resume.degree_input"
                      className="mt-1 rounded-lg"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="graduationYear"
                      className="text-xs font-medium"
                    >
                      Graduation Year
                    </Label>
                    <Input
                      id="graduationYear"
                      name="graduationYear"
                      value={form.graduationYear}
                      onChange={handleChange}
                      placeholder="2025"
                      data-ocid="resume.gradyear_input"
                      className="mt-1 rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">🎯</span>
                <h2 className="font-display font-bold text-base text-foreground">
                  Career Objective
                </h2>
              </div>
              <Textarea
                name="careerObjective"
                value={form.careerObjective}
                onChange={handleChange}
                data-ocid="resume.objective_textarea"
                className="rounded-lg text-sm resize-none"
                rows={4}
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                Auto-generated based on your {match.careerName} match — feel
                free to edit.
              </p>
            </div>

            <div className="p-5 rounded-2xl border border-border bg-card">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-base">⚡</span>
                <h2 className="font-display font-bold text-base text-foreground">
                  Skills
                </h2>
              </div>
              <Textarea
                name="skills"
                value={form.skills}
                onChange={handleChange}
                data-ocid="resume.skills_textarea"
                className="rounded-lg text-sm resize-none"
                rows={3}
                placeholder="Add your skills separated by commas"
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                Pre-filled from your top assessment scores. Add more as needed.
              </p>
            </div>
          </div>

          {/* Resume Preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-base text-foreground">
                Resume Preview
              </h2>
              <Badge variant="secondary" className="text-xs print:hidden">
                Live Preview
              </Badge>
            </div>

            {/* Resume card */}
            <div
              id="resume-preview"
              className={cn(
                "bg-white border-2 border-border rounded-2xl p-6 space-y-5 shadow-card text-sm",
                "print:shadow-none print:border-none print:rounded-none print:p-8",
              )}
              data-ocid="resume.preview_card"
            >
              {/* Header */}
              <div className="border-b-2 border-foreground/20 pb-4">
                <h1 className="font-display text-2xl font-bold text-foreground">
                  {form.fullName || "Your Full Name"}
                </h1>
                <p className="text-primary font-semibold text-sm mt-0.5">
                  Aspiring {match.careerName}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-0.5 mt-2 text-xs text-muted-foreground">
                  {form.email && <span>{form.email}</span>}
                  {form.phone && <span>{form.phone}</span>}
                  {form.linkedinUrl && (
                    <span className="text-primary">{form.linkedinUrl}</span>
                  )}
                </div>
              </div>

              {/* Career Objective */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-1.5">
                  Career Objective
                </h2>
                <p className="text-xs text-foreground/80 leading-relaxed">
                  {form.careerObjective}
                </p>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                  Education
                </h2>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-xs text-foreground">
                      {form.degree || "Degree"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {form.collegeName || "College / University"}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    Expected {form.graduationYear || currentYear}
                  </span>
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                  Key Skills
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {form.skills
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                    .map((skill) => (
                      <span
                        key={skill}
                        className="bg-primary/8 text-primary text-xs px-2 py-0.5 rounded border border-primary/15 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                </div>
              </div>

              {/* Career Roadmap highlights */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                  Recommended Certifications
                </h2>
                <ul className="space-y-1">
                  {match.careerProfile.educationalRoadmap.certifications
                    .slice(0, 3)
                    .map((cert) => (
                      <li
                        key={cert}
                        className="flex items-start gap-1.5 text-xs text-foreground/80"
                      >
                        <span className="text-primary mt-0.5 flex-shrink-0">
                          •
                        </span>
                        {cert}
                      </li>
                    ))}
                </ul>
              </div>

              {/* Action steps */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                  Career Goals
                </h2>
                <ul className="space-y-1">
                  {match.careerProfile.educationalRoadmap.actionSteps
                    .slice(0, 3)
                    .map((step) => (
                      <li
                        key={step}
                        className="flex items-start gap-1.5 text-xs text-foreground/80"
                      >
                        <span className="text-primary mt-0.5 flex-shrink-0">
                          →
                        </span>
                        {step}
                      </li>
                    ))}
                </ul>
              </div>

              {/* Footer note */}
              <div className="pt-2 border-t border-border/40 text-center text-xs text-muted-foreground print:block hidden">
                Generated with CareerPath AI — caffeine.ai
              </div>
            </div>

            <Button
              onClick={() => window.print()}
              data-ocid="resume.submit_button"
              className="w-full mt-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 print:hidden"
            >
              <Printer className="w-4 h-4 mr-2" />
              Print / Save as PDF
            </Button>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-10 pb-8 text-center text-xs text-muted-foreground print:hidden">
          © {currentYear}. Built with <span className="text-red-400">♥</span>{" "}
          using{" "}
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
