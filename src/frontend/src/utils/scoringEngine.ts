import type { CareerMatch, CareerProfile, QuizQuestion } from "../backend.d";
import { type Domain, type InterestDomain, QuizPhase } from "../backend.d";

export type UserAnswers = Record<string, number>; // questionId -> selectedOptionWeight

export interface DomainScores {
  // Skill domains
  communication: number;
  analytical: number;
  creative: number;
  technical: number;
  leadership: number;
  // Interest domains
  technology: number;
  arts_design: number;
  business: number;
  social_education: number;
  science: number;
}

function normalizeScores(raw: DomainScores): DomainScores {
  const values = Object.values(raw);
  const max = Math.max(...values, 1);
  return {
    communication: (raw.communication / max) * 100,
    analytical: (raw.analytical / max) * 100,
    creative: (raw.creative / max) * 100,
    technical: (raw.technical / max) * 100,
    leadership: (raw.leadership / max) * 100,
    technology: (raw.technology / max) * 100,
    arts_design: (raw.arts_design / max) * 100,
    business: (raw.business / max) * 100,
    social_education: (raw.social_education / max) * 100,
    science: (raw.science / max) * 100,
  };
}

export function computeScores(
  questions: QuizQuestion[],
  answers: UserAnswers,
): DomainScores {
  const raw: DomainScores = {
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

  for (const question of questions) {
    const questionIdStr = question.id.toString();
    const weight = answers[questionIdStr];
    if (weight === undefined) continue;

    if (question.phase === QuizPhase.skill_assessment && question.domain) {
      const domain = question.domain as Domain;
      if (domain in raw) {
        raw[domain as keyof DomainScores] += weight;
      }
    } else if (
      question.phase === QuizPhase.interest_questionnaire &&
      question.interestDomain
    ) {
      const domain = question.interestDomain as InterestDomain;
      if (domain in raw) {
        raw[domain as keyof DomainScores] += weight;
      }
    }
  }

  return normalizeScores(raw);
}

export function computeCareerMatches(
  scores: DomainScores,
  profiles: CareerProfile[],
): CareerMatch[] {
  const dotProducts: Array<{ profile: CareerProfile; score: number }> =
    profiles.map((profile) => {
      let dot = 0;

      // Skill weights dot product
      dot += scores.communication * Number(profile.skillWeights.communication);
      dot += scores.analytical * Number(profile.skillWeights.analytical);
      dot += scores.creative * Number(profile.skillWeights.creative);
      dot += scores.technical * Number(profile.skillWeights.technical);
      dot += scores.leadership * Number(profile.skillWeights.leadership);

      // Interest weights dot product
      dot += scores.technology * Number(profile.interestWeights.technology);
      dot += scores.arts_design * Number(profile.interestWeights.arts_design);
      dot += scores.business * Number(profile.interestWeights.business);
      dot +=
        scores.social_education *
        Number(profile.interestWeights.social_education);
      dot += scores.science * Number(profile.interestWeights.science);

      return { profile, score: dot };
    });

  // Sort descending
  dotProducts.sort((a, b) => b.score - a.score);

  const topScore = dotProducts[0]?.score || 1;

  // Return top 5 as CareerMatch
  return dotProducts.slice(0, 5).map((item) => ({
    careerName: item.profile.name,
    matchPercentage: BigInt(Math.round((item.score / topScore) * 100)),
    careerProfile: item.profile,
  }));
}
