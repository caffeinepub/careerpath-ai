import { BookOpen, Brain, Cpu, TrendingUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

interface ProcessingScreenProps {
  onComplete: () => void;
}

const STEPS = [
  { icon: Brain, label: "Analyzing your skill profile..." },
  { icon: Cpu, label: "Running compatibility algorithms..." },
  { icon: TrendingUp, label: "Ranking career matches..." },
  { icon: BookOpen, label: "Building your roadmaps..." },
];

export function ProcessingScreen({ onComplete }: ProcessingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const totalDuration = 2800;
    const stepDuration = totalDuration / STEPS.length;

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        clearInterval(stepInterval);
        return prev;
      });
    }, stepDuration);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, totalDuration / 50);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, totalDuration + 200);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="min-h-screen bg-background flex items-center justify-center px-4"
      data-ocid="processing.loading_state"
    >
      <div className="text-center max-w-md w-full">
        {/* Animated icon cluster */}
        <div className="relative w-28 h-28 mx-auto mb-10">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 animate-spin-slow" />
          {/* Inner pulsing circle */}
          <div className="absolute inset-3 rounded-full bg-primary/5 animate-pulse" />
          {/* Center brain icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-primary-gradient flex items-center justify-center shadow-glow">
              <Brain className="w-8 h-8 text-white" />
            </div>
          </div>
          {/* Orbiting dots */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <motion.div
              key={deg}
              className="absolute w-2 h-2 rounded-full bg-accent"
              style={{
                top: "50%",
                left: "50%",
                transformOrigin: "0 0",
              }}
              animate={{
                rotate: [deg, deg + 360],
                x: [
                  Math.cos((deg * Math.PI) / 180) * 52 - 4,
                  Math.cos(((deg + 360) * Math.PI) / 180) * 52 - 4,
                ],
                y: [
                  Math.sin((deg * Math.PI) / 180) * 52 - 4,
                  Math.sin(((deg + 360) * Math.PI) / 180) * 52 - 4,
                ],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
                delay: (deg / 60) * 0.1,
              }}
            />
          ))}
        </div>

        <motion.h2
          className="font-display text-2xl font-bold text-foreground mb-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          Processing Your Profile
        </motion.h2>
        <motion.p
          className="text-muted-foreground mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          Our AI engine is matching your responses to career paths
        </motion.p>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-muted-foreground">Analyzing</span>
            <span className="text-xs text-muted-foreground font-medium">
              {progress}%
            </span>
          </div>
        </div>

        {/* Steps list */}
        <div className="space-y-3">
          <AnimatePresence>
            {STEPS.map((step, stepIndex) => {
              const isActive = stepIndex === currentStep;
              const isDone = stepIndex < currentStep;

              return (
                <motion.div
                  key={step.label}
                  className="flex items-center gap-3 text-left p-3 rounded-lg"
                  animate={{
                    opacity: isDone ? 0.5 : isActive ? 1 : 0.3,
                    scale: isActive ? 1.02 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300 ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : isDone
                          ? "bg-success text-success-foreground"
                          : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <step.icon className="w-4 h-4" />
                  </div>
                  <span
                    className={`text-sm font-medium transition-colors duration-300 ${
                      isActive ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                  {isActive && (
                    <motion.div
                      className="ml-auto flex gap-0.5"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {[0, 1, 2].map((dot) => (
                        <motion.div
                          key={dot}
                          className="w-1 h-1 rounded-full bg-primary"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 0.8,
                            repeat: Number.POSITIVE_INFINITY,
                            delay: dot * 0.2,
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                  {isDone && (
                    <motion.div
                      className="ml-auto text-success text-xs font-medium"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      ✓
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
