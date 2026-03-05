import type { CareerProfile, QuizQuestion } from "../backend.d";
import { Domain, InterestDomain, QuizPhase } from "../backend.d";

export const FALLBACK_QUESTIONS: QuizQuestion[] = [
  // Skill Assessment Questions
  {
    id: BigInt(1),
    phase: QuizPhase.skill_assessment,
    domain: Domain.technical,
    text: "How comfortable are you with solving complex technical problems using software or hardware tools?",
    options: [
      { weight: BigInt(1), text: "I avoid technical tasks whenever possible" },
      {
        weight: BigInt(2),
        text: "I can handle basic technical tasks with guidance",
      },
      {
        weight: BigInt(3),
        text: "I'm comfortable with most technical problems",
      },
      {
        weight: BigInt(4),
        text: "I excel at solving complex technical challenges",
      },
    ],
  },
  {
    id: BigInt(2),
    phase: QuizPhase.skill_assessment,
    domain: Domain.analytical,
    text: "When presented with large amounts of data or information, how well can you identify patterns and draw meaningful conclusions?",
    options: [
      {
        weight: BigInt(1),
        text: "I find it difficult to analyze complex data",
      },
      { weight: BigInt(2), text: "I can analyze simple data with some effort" },
      { weight: BigInt(3), text: "I'm good at identifying patterns in data" },
      {
        weight: BigInt(4),
        text: "I excel at deep data analysis and insight generation",
      },
    ],
  },
  {
    id: BigInt(3),
    phase: QuizPhase.skill_assessment,
    domain: Domain.creative,
    text: "How often do you come up with original ideas, novel solutions, or creative approaches to everyday problems?",
    options: [
      { weight: BigInt(1), text: "I prefer following established procedures" },
      { weight: BigInt(2), text: "I occasionally think of creative solutions" },
      { weight: BigInt(3), text: "I regularly generate creative ideas" },
      {
        weight: BigInt(4),
        text: "Creativity and innovation define my thinking style",
      },
    ],
  },
  {
    id: BigInt(4),
    phase: QuizPhase.skill_assessment,
    domain: Domain.communication,
    text: "How effectively can you explain complex ideas to others, whether in writing, speaking, or visual presentations?",
    options: [
      { weight: BigInt(1), text: "I struggle to express my ideas clearly" },
      {
        weight: BigInt(2),
        text: "I can communicate reasonably well one-on-one",
      },
      { weight: BigInt(3), text: "I'm good at presenting ideas to groups" },
      {
        weight: BigInt(4),
        text: "I excel at communicating complex ideas to any audience",
      },
    ],
  },
  {
    id: BigInt(5),
    phase: QuizPhase.skill_assessment,
    domain: Domain.leadership,
    text: "When working in a group setting, how naturally do you take charge and guide others toward a shared goal?",
    options: [
      { weight: BigInt(1), text: "I prefer to follow rather than lead" },
      { weight: BigInt(2), text: "I lead occasionally when needed" },
      {
        weight: BigInt(3),
        text: "I naturally take leadership in most situations",
      },
      { weight: BigInt(4), text: "Leadership is a core part of how I operate" },
    ],
  },
  {
    id: BigInt(6),
    phase: QuizPhase.skill_assessment,
    domain: Domain.technical,
    text: "How skilled are you at learning and using new technologies, programming languages, or technical frameworks?",
    options: [
      { weight: BigInt(1), text: "Technology learning is challenging for me" },
      {
        weight: BigInt(2),
        text: "I can learn new tech with significant effort",
      },
      { weight: BigInt(3), text: "I pick up new technologies fairly quickly" },
      {
        weight: BigInt(4),
        text: "I rapidly master new technical tools and concepts",
      },
    ],
  },
  // Interest Questionnaire Questions
  {
    id: BigInt(7),
    phase: QuizPhase.interest_questionnaire,
    interestDomain: InterestDomain.technology,
    text: "How excited are you about working with cutting-edge technology, software development, AI, or digital systems?",
    options: [
      {
        weight: BigInt(1),
        text: "Technology doesn't particularly interest me",
      },
      {
        weight: BigInt(2),
        text: "I use technology but don't want to work in it",
      },
      {
        weight: BigInt(3),
        text: "I'm interested in tech and would enjoy working with it",
      },
      {
        weight: BigInt(4),
        text: "I'm passionate about building and advancing technology",
      },
    ],
  },
  {
    id: BigInt(8),
    phase: QuizPhase.interest_questionnaire,
    interestDomain: InterestDomain.arts_design,
    text: "How drawn are you to creative fields like graphic design, music, film, writing, or visual arts?",
    options: [
      {
        weight: BigInt(1),
        text: "I have no particular interest in creative arts",
      },
      { weight: BigInt(2), text: "I appreciate art but prefer other fields" },
      {
        weight: BigInt(3),
        text: "I enjoy creative work and could see it as a career",
      },
      { weight: BigInt(4), text: "Creative expression is my greatest passion" },
    ],
  },
  {
    id: BigInt(9),
    phase: QuizPhase.interest_questionnaire,
    interestDomain: InterestDomain.business,
    text: "How interested are you in entrepreneurship, management, finance, marketing, or business strategy?",
    options: [
      { weight: BigInt(1), text: "Business topics don't appeal to me" },
      {
        weight: BigInt(2),
        text: "I understand business basics but prefer other areas",
      },
      { weight: BigInt(3), text: "I'm interested in the business world" },
      {
        weight: BigInt(4),
        text: "I'm highly motivated to build or run a business",
      },
    ],
  },
  {
    id: BigInt(10),
    phase: QuizPhase.interest_questionnaire,
    interestDomain: InterestDomain.social_education,
    text: "How much do you enjoy working directly with people — teaching, counseling, healthcare, or community service?",
    options: [
      {
        weight: BigInt(1),
        text: "I prefer working independently or with data",
      },
      {
        weight: BigInt(2),
        text: "I'm okay with people work but it's not my focus",
      },
      {
        weight: BigInt(3),
        text: "I genuinely enjoy helping and educating others",
      },
      {
        weight: BigInt(4),
        text: "Making a difference in people's lives is my calling",
      },
    ],
  },
  {
    id: BigInt(11),
    phase: QuizPhase.interest_questionnaire,
    interestDomain: InterestDomain.science,
    text: "How excited are you about research, scientific discovery, engineering, medicine, or environmental work?",
    options: [
      { weight: BigInt(1), text: "Scientific research doesn't interest me" },
      {
        weight: BigInt(2),
        text: "I find science interesting but prefer applied work",
      },
      { weight: BigInt(3), text: "I enjoy scientific thinking and research" },
      {
        weight: BigInt(4),
        text: "I'm deeply passionate about scientific discovery",
      },
    ],
  },
  {
    id: BigInt(12),
    phase: QuizPhase.interest_questionnaire,
    interestDomain: InterestDomain.technology,
    text: "Would you enjoy designing and building intelligent systems, apps, or digital products that solve real-world problems?",
    options: [
      { weight: BigInt(1), text: "This doesn't sound appealing to me" },
      {
        weight: BigInt(2),
        text: "I could do this but it's not my first choice",
      },
      {
        weight: BigInt(3),
        text: "Yes, I'd enjoy building useful digital products",
      },
      {
        weight: BigInt(4),
        text: "Building intelligent systems is exactly what I want to do",
      },
    ],
  },
];

export const FALLBACK_CAREER_PROFILES: CareerProfile[] = [
  {
    name: "Software Engineer",
    description:
      "Design, develop, and maintain software systems that power the modern world. From mobile apps to enterprise platforms, software engineers solve complex problems through elegant code.",
    skillWeights: {
      communication: BigInt(3),
      analytical: BigInt(5),
      creative: BigInt(4),
      technical: BigInt(5),
      leadership: BigInt(2),
    },
    interestWeights: {
      technology: BigInt(5),
      arts_design: BigInt(1),
      business: BigInt(2),
      social_education: BigInt(1),
      science: BigInt(3),
    },
    educationalRoadmap: {
      degrees: [
        "B.Sc. Computer Science",
        "B.Eng. Software Engineering",
        "B.Sc. Information Technology",
      ],
      subjects: [
        "Data Structures & Algorithms",
        "Operating Systems",
        "Database Management",
        "Software Architecture",
        "Computer Networks",
        "Discrete Mathematics",
      ],
      certifications: [
        "AWS Certified Developer",
        "Google Professional Cloud Developer",
        "Microsoft Azure Developer Associate",
        "Oracle Java Certification",
      ],
      actionSteps: [
        "Build 3-5 portfolio projects on GitHub showcasing full-stack skills",
        "Contribute to open-source projects to gain real-world experience",
        "Practice LeetCode problems daily to prepare for technical interviews",
        "Attend hackathons and coding competitions",
        "Network on LinkedIn and attend tech meetups",
        "Apply for internships in your 2nd or 3rd year of studies",
      ],
    },
  },
  {
    name: "Data Scientist",
    description:
      "Extract actionable insights from complex datasets using statistical analysis, machine learning, and visualization. Data scientists help organizations make smarter, evidence-based decisions.",
    skillWeights: {
      communication: BigInt(3),
      analytical: BigInt(5),
      creative: BigInt(3),
      technical: BigInt(4),
      leadership: BigInt(2),
    },
    interestWeights: {
      technology: BigInt(4),
      arts_design: BigInt(1),
      business: BigInt(3),
      social_education: BigInt(2),
      science: BigInt(5),
    },
    educationalRoadmap: {
      degrees: [
        "B.Sc. Data Science",
        "B.Sc. Statistics",
        "B.Sc. Mathematics",
        "B.Sc. Computer Science with AI/ML focus",
      ],
      subjects: [
        "Machine Learning",
        "Statistics & Probability",
        "Python Programming",
        "Linear Algebra",
        "Data Visualization",
        "Big Data Technologies",
      ],
      certifications: [
        "Google Professional Data Engineer",
        "IBM Data Science Professional Certificate",
        "Databricks Certified Associate Developer",
        "Tableau Desktop Specialist",
      ],
      actionSteps: [
        "Learn Python and R programming languages thoroughly",
        "Complete projects using real datasets from Kaggle competitions",
        "Build a portfolio of end-to-end ML projects with clear documentation",
        "Study statistical concepts and mathematical foundations",
        "Intern at a data-driven company or research institution",
        "Publish a data analysis blog or create YouTube tutorials",
      ],
    },
  },
  {
    name: "UX/UI Designer",
    description:
      "Create intuitive, beautiful digital experiences that delight users. UX designers research user needs, design wireframes, and collaborate with engineers to build products people love.",
    skillWeights: {
      communication: BigInt(4),
      analytical: BigInt(3),
      creative: BigInt(5),
      technical: BigInt(2),
      leadership: BigInt(2),
    },
    interestWeights: {
      technology: BigInt(3),
      arts_design: BigInt(5),
      business: BigInt(2),
      social_education: BigInt(3),
      science: BigInt(1),
    },
    educationalRoadmap: {
      degrees: [
        "B.Des. Interaction Design",
        "B.A. Graphic Design",
        "B.Sc. Human-Computer Interaction",
        "B.Des. Visual Communication",
      ],
      subjects: [
        "Design Thinking",
        "Typography & Visual Design",
        "User Research Methods",
        "Prototyping & Wireframing",
        "Color Theory",
        "Accessibility & Inclusive Design",
      ],
      certifications: [
        "Google UX Design Certificate",
        "Interaction Design Foundation UX Courses",
        "Adobe Certified Expert",
        "Nielsen Norman Group UX Certification",
      ],
      actionSteps: [
        "Build a Figma portfolio with 4-6 case studies showcasing design process",
        "Conduct usability testing on real apps and document findings",
        "Study and replicate designs from award-winning apps",
        "Learn Figma, Adobe XD, and prototyping tools deeply",
        "Join UX communities like ADPList for mentorship",
        "Apply for design internships or freelance small design projects",
      ],
    },
  },
  {
    name: "Product Manager",
    description:
      "Lead cross-functional teams to define, build, and launch successful products. Product managers bridge the gap between business goals, user needs, and technical execution.",
    skillWeights: {
      communication: BigInt(5),
      analytical: BigInt(4),
      creative: BigInt(3),
      technical: BigInt(3),
      leadership: BigInt(5),
    },
    interestWeights: {
      technology: BigInt(4),
      arts_design: BigInt(2),
      business: BigInt(5),
      social_education: BigInt(3),
      science: BigInt(2),
    },
    educationalRoadmap: {
      degrees: [
        "B.Sc. Computer Science",
        "B.B.A. Business Administration",
        "B.Sc. Engineering",
        "B.A. Economics",
      ],
      subjects: [
        "Product Strategy",
        "Agile & Scrum Methodologies",
        "Market Research",
        "User Story Mapping",
        "Data Analytics",
        "Business Model Innovation",
      ],
      certifications: [
        "Certified Scrum Product Owner (CSPO)",
        "Product School PM Certificate",
        "Google Project Management Certificate",
        "Pragmatic Institute Product Management",
      ],
      actionSteps: [
        "Build side projects and document your product decisions",
        "Read 'Inspired' by Marty Cagan and other PM classics",
        "Practice product case studies from PM interview resources",
        "Volunteer to lead projects at college clubs or organizations",
        "Get experience in tech, design, or business roles first",
        "Network with PMs on LinkedIn and seek informational interviews",
      ],
    },
  },
  {
    name: "Business Analyst",
    description:
      "Analyze business processes, identify improvement opportunities, and bridge the gap between technical teams and business stakeholders to drive organizational success.",
    skillWeights: {
      communication: BigInt(5),
      analytical: BigInt(5),
      creative: BigInt(2),
      technical: BigInt(3),
      leadership: BigInt(3),
    },
    interestWeights: {
      technology: BigInt(3),
      arts_design: BigInt(1),
      business: BigInt(5),
      social_education: BigInt(3),
      science: BigInt(3),
    },
    educationalRoadmap: {
      degrees: [
        "B.B.A. Business Administration",
        "B.Sc. Information Systems",
        "B.Sc. Economics",
        "B.Sc. Management Science",
      ],
      subjects: [
        "Business Process Modeling",
        "Requirements Engineering",
        "SQL & Data Analysis",
        "Financial Analysis",
        "Project Management",
        "Systems Thinking",
      ],
      certifications: [
        "CBAP (Certified Business Analysis Professional)",
        "PMI-PBA",
        "IIBA Entry Certificate in Business Analysis",
        "Lean Six Sigma Green Belt",
      ],
      actionSteps: [
        "Learn SQL and Excel for data analysis thoroughly",
        "Practice writing business requirements and process flow diagrams",
        "Intern at a consulting firm or corporate strategy department",
        "Learn tools like Jira, Confluence, and Visio",
        "Take on data analysis projects in college organizations",
        "Build a portfolio of process improvement case studies",
      ],
    },
  },
  {
    name: "Cybersecurity Analyst",
    description:
      "Protect digital assets, networks, and systems from cyber threats. Cybersecurity analysts detect vulnerabilities, respond to incidents, and design security frameworks to keep organizations safe.",
    skillWeights: {
      communication: BigInt(3),
      analytical: BigInt(5),
      creative: BigInt(3),
      technical: BigInt(5),
      leadership: BigInt(2),
    },
    interestWeights: {
      technology: BigInt(5),
      arts_design: BigInt(1),
      business: BigInt(2),
      social_education: BigInt(1),
      science: BigInt(4),
    },
    educationalRoadmap: {
      degrees: [
        "B.Sc. Cybersecurity",
        "B.Sc. Computer Science",
        "B.Sc. Information Security",
        "B.Eng. Network Engineering",
      ],
      subjects: [
        "Network Security",
        "Ethical Hacking & Penetration Testing",
        "Cryptography",
        "Incident Response",
        "Risk Assessment",
        "Forensic Analysis",
      ],
      certifications: [
        "CompTIA Security+",
        "CEH (Certified Ethical Hacker)",
        "CISSP",
        "OSCP (Offensive Security Certified Professional)",
      ],
      actionSteps: [
        "Set up a home lab and practice on platforms like TryHackMe and HackTheBox",
        "Participate in Capture The Flag (CTF) competitions",
        "Learn Linux, networking fundamentals, and scripting",
        "Earn CompTIA Security+ as your first professional certification",
        "Join cybersecurity clubs and bug bounty programs",
        "Stay updated with OWASP, CVE databases, and security news",
      ],
    },
  },
  {
    name: "Environmental Scientist",
    description:
      "Study environmental problems and develop solutions to protect natural ecosystems and public health. Environmental scientists work on climate change, pollution control, conservation, and sustainable development.",
    skillWeights: {
      communication: BigInt(3),
      analytical: BigInt(5),
      creative: BigInt(3),
      technical: BigInt(3),
      leadership: BigInt(2),
    },
    interestWeights: {
      technology: BigInt(2),
      arts_design: BigInt(2),
      business: BigInt(2),
      social_education: BigInt(4),
      science: BigInt(5),
    },
    educationalRoadmap: {
      degrees: [
        "B.Sc. Environmental Science",
        "B.Sc. Biology",
        "B.Sc. Chemistry",
        "B.Eng. Environmental Engineering",
      ],
      subjects: [
        "Ecology & Conservation Biology",
        "Environmental Chemistry",
        "GIS & Remote Sensing",
        "Climate Science",
        "Environmental Policy & Law",
        "Data Analysis",
      ],
      certifications: [
        "LEED Green Associate",
        "HAZWOPER Certification",
        "GIS Professional Certification",
        "Project Management for Environmental Scientists",
      ],
      actionSteps: [
        "Volunteer with local environmental NGOs and conservation projects",
        "Learn GIS tools like ArcGIS and QGIS for spatial analysis",
        "Participate in field research programs and environmental surveys",
        "Publish research findings in college science journals",
        "Apply for internships with environmental agencies or consulting firms",
        "Join student chapters of environmental professional organizations",
      ],
    },
  },
  {
    name: "Graphic Designer",
    description:
      "Create compelling visual communications — logos, branding, marketing materials, and digital content — that convey messages and build brand identities with impact.",
    skillWeights: {
      communication: BigInt(3),
      analytical: BigInt(2),
      creative: BigInt(5),
      technical: BigInt(3),
      leadership: BigInt(2),
    },
    interestWeights: {
      technology: BigInt(2),
      arts_design: BigInt(5),
      business: BigInt(3),
      social_education: BigInt(2),
      science: BigInt(1),
    },
    educationalRoadmap: {
      degrees: [
        "B.Des. Graphic Design",
        "B.F.A. Fine Arts",
        "B.A. Visual Communication",
        "B.Des. Digital Media",
      ],
      subjects: [
        "Typography",
        "Brand Identity Design",
        "Layout & Composition",
        "Color Theory",
        "Digital Illustration",
        "Motion Graphics",
      ],
      certifications: [
        "Adobe Certified Professional",
        "Canva Design Certificate",
        "Google UX Design Certificate",
        "HubSpot Content Marketing Certification",
      ],
      actionSteps: [
        "Build a strong Behance or Dribbble portfolio with 8-10 projects",
        "Master Adobe Illustrator, Photoshop, and InDesign",
        "Take on freelance projects for local businesses or nonprofits",
        "Study design history and current visual design trends",
        "Enter design competitions like Adobe Design Achievement Awards",
        "Create a personal brand and visual identity from scratch",
      ],
    },
  },
  {
    name: "Marketing Manager",
    description:
      "Develop and execute marketing strategies that drive brand awareness, customer acquisition, and business growth. Marketing managers analyze markets, manage campaigns, and lead creative teams.",
    skillWeights: {
      communication: BigInt(5),
      analytical: BigInt(4),
      creative: BigInt(4),
      technical: BigInt(2),
      leadership: BigInt(4),
    },
    interestWeights: {
      technology: BigInt(3),
      arts_design: BigInt(3),
      business: BigInt(5),
      social_education: BigInt(3),
      science: BigInt(1),
    },
    educationalRoadmap: {
      degrees: [
        "B.B.A. Marketing",
        "B.A. Communications",
        "B.Sc. Business",
        "B.A. Digital Marketing",
      ],
      subjects: [
        "Consumer Behavior",
        "Digital Marketing & SEO",
        "Brand Management",
        "Market Research",
        "Content Strategy",
        "Marketing Analytics",
      ],
      certifications: [
        "Google Analytics Certification",
        "HubSpot Digital Marketing Certification",
        "Meta Blueprint Certification",
        "Hootsuite Social Media Marketing",
      ],
      actionSteps: [
        "Run social media for a student organization to build real experience",
        "Build a personal brand on Instagram, LinkedIn, or YouTube",
        "Complete Google, HubSpot, and Meta certifications",
        "Create marketing case studies analyzing successful brand campaigns",
        "Intern at a digital marketing agency or startup",
        "Learn Google Ads, SEO, and email marketing tools",
      ],
    },
  },
  {
    name: "Teacher / Educator",
    description:
      "Inspire and educate the next generation of thinkers, creators, and innovators. Educators develop curriculum, facilitate learning experiences, and shape student development at all levels.",
    skillWeights: {
      communication: BigInt(5),
      analytical: BigInt(3),
      creative: BigInt(4),
      technical: BigInt(2),
      leadership: BigInt(4),
    },
    interestWeights: {
      technology: BigInt(2),
      arts_design: BigInt(3),
      business: BigInt(2),
      social_education: BigInt(5),
      science: BigInt(3),
    },
    educationalRoadmap: {
      degrees: [
        "B.Ed. Education",
        "B.A. with Teaching Certification",
        "B.Sc. with PGDE",
        "B.A. Early Childhood Education",
      ],
      subjects: [
        "Educational Psychology",
        "Curriculum Development",
        "Classroom Management",
        "Assessment & Evaluation",
        "Inclusive Education",
        "Educational Technology",
      ],
      certifications: [
        "Teaching Certification (State/National Board)",
        "Google Educator Certification",
        "Cambridge Assessment International Education",
        "Special Education Certification",
      ],
      actionSteps: [
        "Volunteer as a tutor or teaching assistant at a local school",
        "Join student teaching programs offered by your university",
        "Develop lesson plans and educational materials as practice",
        "Explore EdTech tools like Google Classroom and Kahoot",
        "Connect with practicing teachers for mentorship",
        "Study child development and learning psychology",
      ],
    },
  },
];
