import type { CareerProfile } from "../backend.d";

export interface SalaryIndia {
  fresher: string;
  mid: string;
  senior: string;
}

export interface ExtendedCareerProfile extends CareerProfile {
  salaryIndia: SalaryIndia;
  topCompaniesIndia: string[];
  jobPortals: string[];
  tamilNaduColleges: string[];
}

import { FALLBACK_CAREER_PROFILES } from "./fallbackData";

const EXTENDED_DATA: Record<
  string,
  Pick<
    ExtendedCareerProfile,
    "salaryIndia" | "topCompaniesIndia" | "jobPortals" | "tamilNaduColleges"
  >
> = {
  "Software Engineer": {
    salaryIndia: { fresher: "3–6 LPA", mid: "8–18 LPA", senior: "20–45 LPA" },
    topCompaniesIndia: [
      "TCS",
      "Infosys",
      "Wipro",
      "Zoho",
      "Cognizant",
      "HCL Technologies",
      "Freshworks",
      "PayPal India",
    ],
    jobPortals: [
      "Naukri.com",
      "LinkedIn",
      "Internshala",
      "Indeed India",
      "Shine.com",
    ],
    tamilNaduColleges: [
      "Anna University",
      "IIT Madras",
      "PSG College of Technology",
      "SRM Institute of Science and Technology",
      "VIT Vellore",
      "Amrita University",
      "SASTRA University",
      "SSN College of Engineering",
    ],
  },
  "Data Scientist": {
    salaryIndia: { fresher: "4–8 LPA", mid: "10–22 LPA", senior: "22–50 LPA" },
    topCompaniesIndia: [
      "Mu Sigma",
      "Fractal Analytics",
      "Tiger Analytics",
      "Zoho",
      "Infosys",
      "Wipro",
      "Amazon India",
      "Flipkart",
    ],
    jobPortals: [
      "Naukri.com",
      "LinkedIn",
      "Kaggle Jobs",
      "AngelList",
      "Indeed India",
    ],
    tamilNaduColleges: [
      "IIT Madras",
      "Anna University",
      "PSG College of Technology",
      "Amrita University",
      "VIT Vellore",
      "NIT Trichy",
      "SASTRA University",
      "Sri Sivasubramaniya Nadar College of Engineering",
    ],
  },
  "UX/UI Designer": {
    salaryIndia: { fresher: "3–5 LPA", mid: "7–15 LPA", senior: "18–35 LPA" },
    topCompaniesIndia: [
      "Zoho",
      "Freshworks",
      "Capgemini",
      "Infosys BPM",
      "Wipro Digital",
      "Frog Design",
      "ThoughtWorks",
      "HCL Technologies",
    ],
    jobPortals: [
      "Behance Jobs",
      "Dribbble Jobs",
      "LinkedIn",
      "Naukri.com",
      "Internshala",
    ],
    tamilNaduColleges: [
      "National Institute of Design (Chennai)",
      "SRM Institute",
      "VIT Vellore",
      "Anna University",
      "Srishti Manipal Institute",
      "PSG Design School",
      "Amrita School of Engineering",
    ],
  },
  "Product Manager": {
    salaryIndia: { fresher: "5–9 LPA", mid: "14–28 LPA", senior: "28–60 LPA" },
    topCompaniesIndia: [
      "Zoho",
      "Freshworks",
      "Flipkart",
      "Amazon India",
      "OLA",
      "PayU",
      "Byju's",
      "Swiggy",
    ],
    jobPortals: [
      "LinkedIn",
      "Naukri.com",
      "AngelList",
      "Indeed India",
      "Instahyre",
    ],
    tamilNaduColleges: [
      "IIT Madras",
      "IIM (Chennai/Tiruchirappalli)",
      "Anna University",
      "SASTRA University",
      "SRM Institute",
      "VIT Vellore",
    ],
  },
  "Business Analyst": {
    salaryIndia: { fresher: "3–6 LPA", mid: "8–16 LPA", senior: "18–35 LPA" },
    topCompaniesIndia: [
      "TCS",
      "Infosys",
      "Wipro",
      "Capgemini",
      "Accenture",
      "Cognizant",
      "Deloitte India",
      "KPMG India",
    ],
    jobPortals: [
      "Naukri.com",
      "LinkedIn",
      "Indeed India",
      "Shine.com",
      "TimesJobs",
    ],
    tamilNaduColleges: [
      "Anna University",
      "SRM Institute",
      "VIT Vellore",
      "PSG College of Technology",
      "Amrita University",
      "SASTRA University",
      "Loyola College Chennai",
    ],
  },
  "Cybersecurity Analyst": {
    salaryIndia: { fresher: "3–7 LPA", mid: "9–20 LPA", senior: "20–45 LPA" },
    topCompaniesIndia: [
      "TCS Cyber Security",
      "Infosys Cyber",
      "HCL Technologies",
      "Wipro CyberDefense",
      "IBM India",
      "Palo Alto Networks",
      "Quick Heal Technologies",
      "Bosch India",
    ],
    jobPortals: [
      "Naukri.com",
      "LinkedIn",
      "Indeed India",
      "CyberSecJobs",
      "Internshala",
    ],
    tamilNaduColleges: [
      "Anna University",
      "IIT Madras",
      "PSG College of Technology",
      "SRM Institute",
      "VIT Vellore",
      "Amrita University",
      "NIT Trichy",
    ],
  },
  "Environmental Scientist": {
    salaryIndia: { fresher: "2–4 LPA", mid: "5–10 LPA", senior: "12–22 LPA" },
    topCompaniesIndia: [
      "TNPCB (Tamil Nadu Pollution Control Board)",
      "NEERI",
      "Tata Consultancy Services",
      "L&T Construction",
      "CPCB",
      "Ramky Enviro Engineers",
      "IL&FS Environment",
    ],
    jobPortals: [
      "Naukri.com",
      "LinkedIn",
      "Indeed India",
      "Government Jobs Portal",
      "UPSC",
    ],
    tamilNaduColleges: [
      "Anna University",
      "Bharathidasan University",
      "Madurai Kamaraj University",
      "Amrita University",
      "Periyar University",
      "SASTRA University",
    ],
  },
  "Graphic Designer": {
    salaryIndia: { fresher: "2–4 LPA", mid: "5–12 LPA", senior: "14–28 LPA" },
    topCompaniesIndia: [
      "Zoho",
      "Freshworks",
      "Ogilvy India",
      "McCann India",
      "Leo Burnett",
      "Wunderman Thompson",
      "DDB Mudra",
      "Cognizant Creative",
    ],
    jobPortals: [
      "Behance Jobs",
      "Dribbble Jobs",
      "LinkedIn",
      "Naukri.com",
      "Internshala",
    ],
    tamilNaduColleges: [
      "National Institute of Fashion Technology (Chennai)",
      "PSG Design School",
      "SRM Institute",
      "VIT Vellore",
      "Srishti Manipal",
      "Anna University",
    ],
  },
  "Marketing Manager": {
    salaryIndia: { fresher: "3–5 LPA", mid: "8–18 LPA", senior: "18–40 LPA" },
    topCompaniesIndia: [
      "Hindustan Unilever",
      "ITC Limited",
      "Colgate India",
      "Pepsico India",
      "Zoho",
      "Freshworks",
      "OLA",
      "Byju's",
    ],
    jobPortals: [
      "LinkedIn",
      "Naukri.com",
      "Indeed India",
      "Internshala",
      "Shine.com",
    ],
    tamilNaduColleges: [
      "IIM (Tiruchirappalli)",
      "Loyola College Chennai",
      "SRM Institute",
      "VIT Vellore",
      "SASTRA University",
      "PSG Institute of Management",
      "Anna University",
    ],
  },
  "Teacher / Educator": {
    salaryIndia: { fresher: "2–4 LPA", mid: "4–9 LPA", senior: "9–18 LPA" },
    topCompaniesIndia: [
      "CBSE Schools",
      "State Government Schools",
      "Byju's",
      "Unacademy",
      "Vedantu",
      "WhiteHat Jr",
      "Chegg India",
      "Pearson India",
    ],
    jobPortals: [
      "Naukri.com",
      "LinkedIn",
      "TeacherOn",
      "Government Jobs Portal",
      "Indeed India",
    ],
    tamilNaduColleges: [
      "Tamil Nadu Teachers Education University",
      "Anna University (B.Ed programs)",
      "Madurai Kamaraj University",
      "Bharathidasan University",
      "Alagappa University",
      "Annamalai University",
    ],
  },
};

export const EXTENDED_CAREER_PROFILES: ExtendedCareerProfile[] =
  FALLBACK_CAREER_PROFILES.map((profile) => {
    const extra = EXTENDED_DATA[profile.name];
    if (extra) {
      return { ...profile, ...extra };
    }
    // Fallback for any profile not in the extended data
    return {
      ...profile,
      salaryIndia: { fresher: "3–6 LPA", mid: "8–18 LPA", senior: "18–40 LPA" },
      topCompaniesIndia: ["TCS", "Infosys", "Wipro", "HCL Technologies"],
      jobPortals: ["Naukri.com", "LinkedIn", "Indeed India"],
      tamilNaduColleges: ["Anna University", "SRM Institute", "VIT Vellore"],
    };
  });

export function getExtendedProfile(
  careerName: string,
): ExtendedCareerProfile | undefined {
  return EXTENDED_CAREER_PROFILES.find((p) => p.name === careerName);
}
