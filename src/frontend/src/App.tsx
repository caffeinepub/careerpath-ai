import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import type { CareerMatch } from "./backend.d";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { ProcessingScreen } from "./components/ProcessingScreen";
import { QuizScreen } from "./components/QuizScreen";
import { ResultsPage } from "./components/ResultsPage";
import { ResumeBuilder } from "./components/ResumeBuilder";
import { RoadmapPage } from "./components/RoadmapPage";
import { LanguageProvider } from "./context/LanguageContext";
import { useGetCareerProfiles, useGetQuestions } from "./hooks/useQueries";
import {
  FALLBACK_CAREER_PROFILES,
  FALLBACK_QUESTIONS,
} from "./utils/fallbackData";
import { computeCareerMatches, computeScores } from "./utils/scoringEngine";
import type { DomainScores } from "./utils/scoringEngine";

type AppScreen =
  | "login"
  | "landing"
  | "quiz"
  | "processing"
  | "results"
  | "roadmap"
  | "resume";

const DEFAULT_SCORES: DomainScores = {
  communication: 0,
  analytical: 0,
  creative: 0,
  technical: 0,
  leadership: 0,
  technology: 0,
  arts_design: 0,
  business: 0,
  social_education: 0,
  science: 0,
};

function AppContent() {
  const [screen, setScreen] = useState<AppScreen>("login");
  const [matches, setMatches] = useState<CareerMatch[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<CareerMatch | null>(null);
  const [scores, setScores] = useState<DomainScores>(DEFAULT_SCORES);
  const [userName, setUserName] = useState<string | undefined>(undefined);

  const { data: backendQuestions } = useGetQuestions();
  const { data: backendProfiles } = useGetCareerProfiles();

  // Use backend data if available, fall back to sample data
  const questions =
    backendQuestions && backendQuestions.length > 0
      ? backendQuestions
      : FALLBACK_QUESTIONS;

  const profiles =
    backendProfiles && backendProfiles.length > 0
      ? backendProfiles
      : FALLBACK_CAREER_PROFILES;

  const handleLoginComplete = useCallback((name?: string) => {
    setUserName(name);
    setScreen("landing");
  }, []);

  const handleStart = useCallback(() => {
    setScreen("quiz");
  }, []);

  const handleQuizComplete = useCallback(
    (answers: Record<string, number>) => {
      setScreen("processing");

      // Compute scores and matches synchronously
      const computed = computeScores(questions, answers);
      const careerMatches = computeCareerMatches(computed, profiles);
      setScores(computed);
      setMatches(careerMatches);
    },
    [questions, profiles],
  );

  const handleProcessingComplete = useCallback(() => {
    setScreen("results");
  }, []);

  const handleViewRoadmap = useCallback((match: CareerMatch) => {
    setSelectedMatch(match);
    setScreen("roadmap");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBackToResults = useCallback(() => {
    setScreen("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBuildResume = useCallback(() => {
    setScreen("resume");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleBackToRoadmap = useCallback(() => {
    setScreen("roadmap");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleRetake = useCallback(() => {
    setMatches([]);
    setSelectedMatch(null);
    setScores(DEFAULT_SCORES);
    setScreen("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const selectedMatchRank = selectedMatch
    ? matches.findIndex((m) => m.careerName === selectedMatch.careerName) + 1
    : 1;

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {screen === "login" && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginPage onComplete={handleLoginComplete} />
          </motion.div>
        )}

        {screen === "landing" && (
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LandingPage onStart={handleStart} userName={userName} />
          </motion.div>
        )}

        {screen === "quiz" && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
          >
            <QuizScreen questions={questions} onComplete={handleQuizComplete} />
          </motion.div>
        )}

        {screen === "processing" && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ProcessingScreen onComplete={handleProcessingComplete} />
          </motion.div>
        )}

        {screen === "results" && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <ResultsPage
              matches={matches}
              scores={scores}
              onViewRoadmap={handleViewRoadmap}
              onRetake={handleRetake}
            />
          </motion.div>
        )}

        {screen === "roadmap" && selectedMatch && (
          <motion.div
            key="roadmap"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <RoadmapPage
              match={selectedMatch}
              rank={selectedMatchRank}
              onBack={handleBackToResults}
              onRetake={handleRetake}
              onBuildResume={handleBuildResume}
            />
          </motion.div>
        )}

        {screen === "resume" && selectedMatch && (
          <motion.div
            key="resume"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
          >
            <ResumeBuilder
              match={selectedMatch}
              scores={scores}
              onBack={handleBackToRoadmap}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
