export type Lang = "en" | "ta";

const translations: Record<string, Record<Lang, string>> = {
  // App branding
  "app.name": { en: "CareerPath AI", ta: "வாழ்க்கை பாதை AI" },
  "app.tagline": {
    en: "Discover Your Perfect Career",
    ta: "உங்கள் சரியான வாழ்க்கையை கண்டறியுங்கள்",
  },

  // Landing page
  "landing.hero_title": {
    en: "Discover Your Perfect Career Path",
    ta: "உங்கள் சரியான வாழ்க்கை பாதையை கண்டறியுங்கள்",
  },
  "landing.hero_subtitle": {
    en: "Take our intelligent skill and interest assessment to uncover careers that align with your strengths. Get a personalized educational roadmap in under 2 minutes.",
    ta: "உங்கள் திறன்கள் மற்றும் ஆர்வங்களை மதிப்பிடும் நமது சோதனையில் கலந்துகொண்டு உங்களுக்கு ஏற்ற வாழ்க்கையைக் கண்டறியுங்கள். 2 நிமிடங்களில் தனிப்பட்ட கல்வி வழிமாப்பு பெறுங்கள்.",
  },
  "landing.start_assessment": {
    en: "Start Free Assessment",
    ta: "மதிப்பீடு தொடங்கு",
  },
  "landing.no_signup": { en: "No sign-up required", ta: "பதிவு தேவையில்லை" },
  "landing.takes_time": { en: "Takes ~2 minutes", ta: "~2 நிமிடம் ஆகும்" },
  "landing.how_works": {
    en: "How CareerPath AI Works",
    ta: "CareerPath AI எப்படி வேலை செய்கிறது",
  },
  "landing.how_subtitle": {
    en: "A three-phase system designed to map your potential to your future",
    ta: "உங்கள் திறனை எதிர்காலத்துடன் இணைக்கும் மூன்று கட்ட முறை",
  },
  "landing.journey_title": {
    en: "Your Journey in 3 Steps",
    ta: "3 படிகளில் உங்கள் பயணம்",
  },
  "landing.step1_title": {
    en: "Step 1: Take the Assessment",
    ta: "படி 1: மதிப்பீடு எடு",
  },
  "landing.step2_title": { en: "Step 2: Get Matched", ta: "படி 2: பொருத்தம் பார்" },
  "landing.step3_title": {
    en: "Step 3: Follow the Roadmap",
    ta: "படி 3: வழிமாப்பு பின்பற்று",
  },
  "landing.step1_desc": {
    en: "Answer questions about your skills and what excites you most",
    ta: "உங்கள் திறன்கள் மற்றும் ஆர்வங்களைப் பற்றிய கேள்விகளுக்கு பதிலளிக்கவும்",
  },
  "landing.step2_desc": {
    en: "Our algorithm calculates your top 5 career matches with scores",
    ta: "நமது அல்காரிதம் உங்களுக்கு பொருத்தமான முதல் 5 தொழில்களை கணக்கிடும்",
  },
  "landing.step3_desc": {
    en: "Receive a tailored educational plan to achieve your dream career",
    ta: "உங்கள் இலக்கு வாழ்க்கைக்கான தனிப்பட்ட கல்வி திட்டம் பெறுங்கள்",
  },
  "landing.begin_assessment": {
    en: "Begin My Assessment",
    ta: "மதிப்பீட்டை தொடங்கு",
  },

  // Feature titles
  "feature.ai_matching": { en: "AI-Powered Matching", ta: "AI பொருத்தம்" },
  "feature.skill_assessment": { en: "Skill Assessment", ta: "திறன் மதிப்பீடு" },
  "feature.roadmap": { en: "Educational Roadmap", ta: "கல்வி வழிமாப்பு" },
  "feature.insights": { en: "Career Insights", ta: "தொழில் தகவல்கள்" },

  // Quiz
  "quiz.skills": { en: "Skills", ta: "திறன்கள்" },
  "quiz.interests": { en: "Interests", ta: "ஆர்வங்கள்" },
  "quiz.next_question": { en: "Next Question", ta: "அடுத்த கேள்வி" },
  "quiz.back": { en: "Back", ta: "பின்" },
  "quiz.get_results": { en: "Get My Results", ta: "என் முடிவுகள் பார்" },
  "quiz.question_of": { en: "Question", ta: "கேள்வி" },
  "quiz.of": { en: "of", ta: "இல்" },
  "quiz.loading": { en: "Loading questions...", ta: "கேள்விகள் ஏற்றுகிறது..." },
  "quiz.phase_label_skills": { en: "Skills Assessment", ta: "திறன் மதிப்பீடு" },
  "quiz.phase_label_interests": {
    en: "Interests Assessment",
    ta: "ஆர்வ மதிப்பீடு",
  },

  // Results
  "results.your_matches": {
    en: "Your Career Matches",
    ta: "உங்கள் தொழில் பொருத்தங்கள்",
  },
  "results.assessment_complete": {
    en: "Assessment Complete",
    ta: "மதிப்பீடு முடிந்தது",
  },
  "results.based_on": {
    en: "Based on your skill profile and interests, here are your top",
    ta: "உங்கள் திறன் சுயவிவரம் மற்றும் ஆர்வங்களின் அடிப்படையில், உங்கள் சிறந்த",
  },
  "results.career_matches": {
    en: "career matches ranked by compatibility.",
    ta: "தொழில் பொருத்தங்கள் இங்கே.",
  },
  "results.view_roadmap": { en: "View Roadmap", ta: "வழிமாப்பு பார்" },
  "results.view_full_roadmap": {
    en: "View Full Roadmap",
    ta: "முழு வழிமாப்பு பார்",
  },
  "results.retake": { en: "Retake", ta: "மீண்டும் எடு" },
  "results.retake_assessment": { en: "Retake Assessment", ta: "மீண்டும் மதிப்பீடு" },
  "results.not_expected": {
    en: "Not what you expected? Your answers shape your results.",
    ta: "எதிர்பார்த்தது இல்லையா? உங்கள் பதில்களே முடிவை தீர்மானிக்கின்றன.",
  },
  "results.best_match": { en: "#1 Best Match", ta: "#1 சிறந்த பொருத்தம்" },
  "results.compare_hint": {
    en: "Select 2 careers using the Compare button to see a side-by-side comparison.",
    ta: "2 தொழில்களை தேர்ந்தெடுத்து ஒப்பிட்டு பாருங்கள்.",
  },
  "results.compare": { en: "Compare", ta: "ஒப்பிடு" },
  "results.compare_now": { en: "Compare Now", ta: "இப்போது ஒப்பிடு" },
  "results.selected_compare": {
    en: "2 careers selected for comparison",
    ta: "2 தொழில்கள் ஒப்பீட்டிற்காக தேர்ந்தெடுக்கப்பட்டன",
  },
  "results.added": { en: "Added", ta: "சேர்க்கப்பட்டது" },
  "results.compatible": { en: "Compatible", ta: "பொருத்தமான" },
  "results.excellent_match": { en: "Excellent Match", ta: "சிறந்த பொருத்தம்" },
  "results.good_match": { en: "Good Match", ta: "நல்ல பொருத்தம்" },
  "results.moderate_match": { en: "Moderate Match", ta: "சாதாரண பொருத்தம்" },
  "results.fresher": { en: "Fresher", ta: "புதியவர்" },

  // Skill radar chart
  "radar.title": { en: "Your Skill Profile", ta: "உங்கள் திறன் சுயவிவரம்" },
  "radar.top_strength": { en: "Top strength", ta: "சிறந்த திறன்" },
  "skill.technical": { en: "Technical", ta: "தொழில்நுட்பம்" },
  "skill.analytical": { en: "Analytical", ta: "பகுப்பாய்வு" },
  "skill.creative": { en: "Creative", ta: "படைப்பாற்றல்" },
  "skill.communication": { en: "Communication", ta: "தொடர்பு" },
  "skill.leadership": { en: "Leadership", ta: "தலைமை" },

  // Login page
  "login.title": { en: "Login", ta: "உள்நுழை" },
  "login.register": { en: "Register", ta: "பதிவு செய்" },
  "login.welcome_back": { en: "Welcome back", ta: "மீண்டும் வரவேற்கிறோம்" },
  "login.name": { en: "Name", ta: "பெயர்" },
  "login.email": { en: "Email", ta: "மின்னஞ்சல்" },
  "login.password": { en: "Password", ta: "கடவுச்சொல்" },
  "login.confirm_password": { en: "Confirm Password", ta: "கடவுச்சொல் உறுதிசெய்" },
  "login.continue_guest": { en: "Continue as Guest", ta: "விருந்தாளியாக தொடர்" },
  "login.submit": { en: "Login", ta: "உள்நுழை" },
  "login.register_submit": { en: "Create Account", ta: "கணக்கு உருவாக்கு" },
  "login.greeting": { en: "Welcome! 👋", ta: "வணக்கம்! 👋" },
  "login.subtitle": {
    en: "Your career journey starts here",
    ta: "உங்கள் வாழ்க்கை பயணம் இங்கே தொடங்குகிறது",
  },
  "login.quote": {
    en: '"The future belongs to those who believe in the beauty of their dreams."',
    ta: '"கனவுகளின் அழகில் நம்பிக்கை வைப்பவர்களுக்கே எதிர்காலம் சொந்தமானது."',
  },
  "login.name_placeholder": {
    en: "Enter your full name",
    ta: "உங்கள் முழு பெயரை உள்ளிடவும்",
  },
  "login.email_placeholder": { en: "Enter your email", ta: "மின்னஞ்சல் உள்ளிடவும்" },
  "login.password_placeholder": {
    en: "Enter your password",
    ta: "கடவுச்சொல் உள்ளிடவும்",
  },
  "login.confirm_placeholder": {
    en: "Confirm your password",
    ta: "கடவுச்சொல் மீண்டும் உள்ளிடவும்",
  },
  "login.connect_ii": {
    en: "Connect with Internet Identity",
    ta: "அடையாளம் இணைக்கவும்",
  },
  "login.or": { en: "or", ta: "அல்லது" },
  "login.logging_in": { en: "Connecting...", ta: "இணைக்கிறது..." },

  // Header
  "header.logged_in_as": { en: "Logged in as", ta: "உள்நுழைந்துள்ளீர்கள்" },
  "header.logout": { en: "Logout", ta: "வெளியேறு" },

  // General
  "general.free_assessment": { en: "Free Assessment", ta: "இலவச மதிப்பீடு" },
  "general.ai_powered": {
    en: "AI-Powered Career Guidance",
    ta: "AI வழிகாட்டும் தொழில் வழிகாட்டுதல்",
  },
  "general.built_with": { en: "Built with", ta: "உருவாக்கப்பட்டது" },
};

export function t(key: string, lang: Lang): string {
  const entry = translations[key];
  if (!entry) return key;
  return entry[lang] ?? entry.en ?? key;
}
