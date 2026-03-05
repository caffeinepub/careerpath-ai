import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { motion } from "motion/react";

interface Phase {
  id: string;
  label: string;
  stepNumber: number;
}

interface QuizPhaseIndicatorProps {
  phases: Phase[];
  currentPhaseId: string;
  completedPhaseIds: string[];
}

export function QuizPhaseIndicator({
  phases,
  currentPhaseId,
  completedPhaseIds,
}: QuizPhaseIndicatorProps) {
  return (
    <div
      className="flex items-center gap-0 w-full max-w-sm mx-auto"
      data-ocid="quiz.phase_tab"
    >
      {phases.map((phase, index) => {
        const isCompleted = completedPhaseIds.includes(phase.id);
        const isCurrent = phase.id === currentPhaseId;
        const isUpcoming = !isCompleted && !isCurrent;

        return (
          <div key={phase.id} className="flex items-center flex-1">
            {/* Step circle */}
            <div className="flex flex-col items-center flex-shrink-0">
              <motion.div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all duration-300",
                  isCompleted &&
                    "bg-primary border-primary text-primary-foreground",
                  isCurrent && "bg-primary/10 border-primary text-primary",
                  isUpcoming &&
                    "bg-background border-border text-muted-foreground",
                )}
                animate={{
                  scale: isCurrent ? 1.1 : 1,
                }}
                transition={{ duration: 0.2 }}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <span>{phase.stepNumber}</span>
                )}
              </motion.div>
              <span
                className={cn(
                  "text-xs mt-1 font-medium whitespace-nowrap",
                  isCurrent && "text-primary",
                  isCompleted && "text-muted-foreground",
                  isUpcoming && "text-muted-foreground/60",
                )}
              >
                {phase.label}
              </span>
            </div>

            {/* Connector line */}
            {index < phases.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 mb-5 bg-border overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  initial={{ width: "0%" }}
                  animate={{ width: isCompleted ? "100%" : "0%" }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
