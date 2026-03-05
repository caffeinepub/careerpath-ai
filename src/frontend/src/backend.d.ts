import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CareerMatch {
    careerName: string;
    matchPercentage: bigint;
    careerProfile: CareerProfile;
}
export interface QuizQuestion {
    id: bigint;
    domain?: Domain;
    interestDomain?: InterestDomain;
    text: string;
    phase: QuizPhase;
    options: Array<AnswerOption>;
}
export interface AssessmentResult {
    userId?: Principal;
    scores: {
        communication: bigint;
        analytical: bigint;
        creative: bigint;
        technical: bigint;
        technology: bigint;
        leadership: bigint;
        arts_design: bigint;
        business: bigint;
        social_education: bigint;
        science: bigint;
    };
    sessionId: string;
    topMatches: Array<CareerMatch>;
}
export interface AnswerOption {
    weight: bigint;
    text: string;
}
export interface CareerProfile {
    name: string;
    description: string;
    interestWeights: {
        technology: bigint;
        arts_design: bigint;
        business: bigint;
        social_education: bigint;
        science: bigint;
    };
    skillWeights: {
        communication: bigint;
        analytical: bigint;
        creative: bigint;
        technical: bigint;
        leadership: bigint;
    };
    educationalRoadmap: {
        subjects: Array<string>;
        degrees: Array<string>;
        actionSteps: Array<string>;
        certifications: Array<string>;
    };
}
export interface UserProfile {
    name: string;
    email: string;
}
export enum Domain {
    communication = "communication",
    analytical = "analytical",
    creative = "creative",
    technical = "technical",
    leadership = "leadership"
}
export enum InterestDomain {
    technology = "technology",
    arts_design = "arts_design",
    business = "business",
    social_education = "social_education",
    science = "science"
}
export enum QuizPhase {
    interest_questionnaire = "interest_questionnaire",
    skill_assessment = "skill_assessment"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllResults(): Promise<Array<[string, AssessmentResult]>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCareerProfiles(): Promise<Array<CareerProfile>>;
    getQuestions(): Promise<Array<QuizQuestion>>;
    getResult(sessionId: string): Promise<AssessmentResult>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveResult(result: AssessmentResult): Promise<void>;
}
