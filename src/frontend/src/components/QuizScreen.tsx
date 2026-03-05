import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { QuizQuestion } from "../backend.d";
import { QuizPhase } from "../backend.d";
import { useLanguage } from "../context/LanguageContext";
import { getQuestionTranslation } from "../utils/questionTranslations";
import { t } from "../utils/translations";
import { LanguageToggle } from "./LanguageToggle";
import { QuizPhaseIndicator } from "./QuizPhaseIndicator";

interface QuizScreenProps {
  questions: QuizQuestion[];
  onComplete: (answers: Record<string, number>) => void;
}

const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

export function QuizScreen({ questions, onComplete }: QuizScreenProps) {
  const { lang } = useLanguage();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [questionIndexInPhase, setQuestionIndexInPhase] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const PHASES = [
    {
      id: QuizPhase.skill_assessment,
      label: t("quiz.skills", lang),
      stepNumber: 1,
    },
    {
      id: QuizPhase.interest_questionnaire,
      label: t("quiz.interests", lang),
      stepNumber: 2,
    },
  ];

  const PHASE_COLORS: Record<string, string> = {
    [QuizPhase.skill_assessment]: "from-primary to-accent",
    [QuizPhase.interest_questionnaire]: "from-accent to-chart-2",
  };

  const currentPhase = PHASES[currentPhaseIndex];
  const phaseQuestions = questions.filter((q) => q.phase === currentPhase.id);
  const currentQuestion = phaseQuestions[questionIndexInPhase];

  const totalInPhase = phaseQuestions.length;
  const progressInPhase =
    totalInPhase > 0 ? ((questionIndexInPhase + 1) / totalInPhase) * 100 : 0;

  const currentQuestionIdStr = currentQuestion?.id?.toString() ?? "";
  const selectedWeight = answers[currentQuestionIdStr];
  const hasAnswer = selectedWeight !== undefined;

  const isLastPhase = currentPhaseIndex === PHASES.length - 1;
  const isLastQuestion = questionIndexInPhase === totalInPhase - 1;

  const completedPhaseIds = PHASES.slice(0, currentPhaseIndex).map((p) => p.id);

  // Reset question index when phase changes
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentionally tracks phase changes only
  useEffect(() => {
    setQuestionIndexInPhase(0);
    setDirection(1);
  }, [currentPhaseIndex]);

  function handleSelectOption(weight: number) {
    setAnswers((prev) => ({ ...prev, [currentQuestionIdStr]: weight }));
  }

  function handleNext() {
    if (!hasAnswer) return;
    setDirection(1);

    if (isLastQuestion) {
      if (isLastPhase) {
        onComplete(answers);
      } else {
        setCurrentPhaseIndex((prev) => prev + 1);
      }
    } else {
      setQuestionIndexInPhase((prev) => prev + 1);
    }
  }

  function handlePrev() {
    setDirection(-1);
    if (questionIndexInPhase > 0) {
      setQuestionIndexInPhase((prev) => prev - 1);
    } else if (currentPhaseIndex > 0) {
      setCurrentPhaseIndex((prev) => prev - 1);
      // Will set to last question of previous phase via useEffect + manual override
      const prevPhaseQuestions = questions.filter(
        (q) => q.phase === PHASES[currentPhaseIndex - 1].id,
      );
      setQuestionIndexInPhase(prevPhaseQuestions.length - 1);
    }
  }

  const canGoBack = questionIndexInPhase > 0 || currentPhaseIndex > 0;
  const gradientClass =
    PHASE_COLORS[currentPhase.id] ?? "from-primary to-accent";

  // Get translated question text and options
  const translation = currentQuestion
    ? getQuestionTranslation(currentQuestion.id.toString(), lang)
    : null;

  const questionText = translation?.text ?? currentQuestion?.text ?? "";
  const phaseLabelKey =
    currentPhase.id === QuizPhase.skill_assessment
      ? "quiz.phase_label_skills"
      : "quiz.phase_label_interests";

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p
          className="text-muted-foreground"
          style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
        >
          {t("quiz.loading", lang)}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-primary-gradient flex items-center justify-center">
              <span className="text-white text-xs font-bold">CA</span>
            </div>
            <span className="font-display font-bold text-sm text-foreground hidden sm:block">
              {t("app.name", lang)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {t("quiz.question_of", lang)} {questionIndexInPhase + 1}{" "}
              {t("quiz.of", lang)} {totalInPhase}
            </Badge>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-8">
        {/* Phase indicator */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <QuizPhaseIndicator
            phases={PHASES}
            currentPhaseId={currentPhase.id}
            completedPhaseIds={completedPhaseIds}
          />
        </motion.div>

        {/* Progress bar */}
        <div className="mb-8" data-ocid="quiz.progress_bar">
          <div className="flex justify-between items-center mb-2">
            <span
              className="text-sm font-medium text-foreground"
              style={{
                fontFamily:
                  lang === "ta" ? "'Noto Sans Tamil', sans-serif" : undefined,
              }}
            >
              {t(phaseLabelKey, lang)}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progressInPhase)}%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className={`h-full rounded-full bg-gradient-to-r ${gradientClass}`}
              initial={{ width: "0%" }}
              animate={{ width: `${progressInPhase}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Question card */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${currentPhaseIndex}-${questionIndexInPhase}`}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Question text */}
            <div className="mb-6">
              <div className="inline-block mb-3">
                <Badge
                  className={`bg-gradient-to-r ${gradientClass} text-white border-0 text-xs`}
                  style={{
                    fontFamily:
                      lang === "ta"
                        ? "'Noto Sans Tamil', sans-serif"
                        : undefined,
                  }}
                >
                  {currentPhase.label}
                </Badge>
              </div>
              <h2
                className="font-display text-xl md:text-2xl font-bold text-foreground leading-snug text-balance"
                style={{
                  fontFamily:
                    lang === "ta"
                      ? "'Noto Sans Tamil', 'Bricolage Grotesque', sans-serif"
                      : undefined,
                }}
              >
                {questionText}
              </h2>
            </div>

            {/* Answer options */}
            <div className="space-y-3 mb-8">
              {currentQuestion.options.map((option, optionIndex) => {
                const weight = Number(option.weight);
                const isSelected = selectedWeight === weight;
                const letter =
                  OPTION_LETTERS[optionIndex] ?? String(optionIndex + 1);
                const ocidIndex = optionIndex + 1;

                // Get translated option text
                const translatedOptionText =
                  translation?.options[optionIndex] ?? option.text;

                return (
                  <motion.button
                    key={option.text}
                    data-ocid={`quiz.option.${ocidIndex}`}
                    onClick={() => handleSelectOption(weight)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start gap-3 group",
                      isSelected
                        ? "option-selected"
                        : "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
                    )}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div
                      className={cn(
                        "flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-colors duration-200",
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary",
                      )}
                    >
                      {letter}
                    </div>
                    <span
                      className={cn(
                        "text-sm md:text-base leading-relaxed pt-0.5 transition-colors duration-200",
                        isSelected
                          ? "text-foreground font-medium"
                          : "text-foreground/80",
                      )}
                      style={{
                        fontFamily:
                          lang === "ta"
                            ? "'Noto Sans Tamil', sans-serif"
                            : undefined,
                      }}
                    >
                      {translatedOptionText}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-3">
              {canGoBack && (
                <Button
                  variant="outline"
                  onClick={handlePrev}
                  data-ocid="quiz.prev_button"
                  className="flex-shrink-0 rounded-xl border-2"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  <span
                    style={{
                      fontFamily:
                        lang === "ta"
                          ? "'Noto Sans Tamil', sans-serif"
                          : undefined,
                    }}
                  >
                    {t("quiz.back", lang)}
                  </span>
                </Button>
              )}

              {isLastQuestion && isLastPhase ? (
                <Button
                  onClick={handleNext}
                  disabled={!hasAnswer}
                  data-ocid="quiz.submit_button"
                  className="flex-1 rounded-xl bg-gradient-to-r from-primary to-accent text-white border-0 font-semibold py-6 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 hover:opacity-90 hover:shadow-glow"
                >
                  <Send className="w-4 h-4 mr-2" />
                  <span
                    style={{
                      fontFamily:
                        lang === "ta"
                          ? "'Noto Sans Tamil', sans-serif"
                          : undefined,
                    }}
                  >
                    {t("quiz.get_results", lang)}
                  </span>
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!hasAnswer}
                  data-ocid="quiz.next_button"
                  className="flex-1 rounded-xl bg-gradient-to-r from-primary to-accent text-white border-0 font-semibold py-6 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 hover:opacity-90"
                >
                  <span
                    style={{
                      fontFamily:
                        lang === "ta"
                          ? "'Noto Sans Tamil', sans-serif"
                          : undefined,
                    }}
                  >
                    {t("quiz.next_question", lang)}
                  </span>
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
