import { useQuery } from "@tanstack/react-query";
import type { CareerProfile, QuizQuestion } from "../backend.d";
import { useActor } from "./useActor";

export function useGetQuestions() {
  const { actor, isFetching } = useActor();
  return useQuery<QuizQuestion[]>({
    queryKey: ["questions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuestions();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetCareerProfiles() {
  const { actor, isFetching } = useActor();
  return useQuery<CareerProfile[]>({
    queryKey: ["careerProfiles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCareerProfiles();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}
