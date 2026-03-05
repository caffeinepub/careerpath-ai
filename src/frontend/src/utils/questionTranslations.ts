export interface QuestionTranslation {
  text: string;
  options: string[];
}

export type QuestionTranslationMap = Record<
  string,
  { en: QuestionTranslation; ta: QuestionTranslation }
>;

export const QUESTION_TRANSLATIONS: QuestionTranslationMap = {
  "1": {
    en: {
      text: "Are you good at using computers and software?",
      options: ["Not at all", "A little", "Fairly good", "Very good"],
    },
    ta: {
      text: "நீங்கள் கணினி மற்றும் மென்பொருள் பயன்படுத்த நன்றாக இருக்கிறீர்களா?",
      options: ["இல்லவே இல்லை", "கொஞ்சம்", "பரவாயில்லை", "மிகவும் நன்றாக"],
    },
  },
  "2": {
    en: {
      text: "Can you solve problems step-by-step logically?",
      options: [
        "Very hard for me",
        "Sometimes",
        "Usually yes",
        "Always easily",
      ],
    },
    ta: {
      text: "படிப்படியாக தர்க்கரீதியாக பிரச்சினைகளை தீர்க்க முடியுமா?",
      options: ["மிகவும் கஷ்டம்", "சில நேரம்", "பொதுவாக ஆம்", "எப்போதும் எளிதாக"],
    },
  },
  "3": {
    en: {
      text: "Do you come up with new ideas easily?",
      options: ["Rarely", "Sometimes", "Often", "Always"],
    },
    ta: {
      text: "புதிய யோசனைகள் எளிதாக வருகிறதா?",
      options: ["அரிதாக", "சில நேரம்", "அடிக்கடி", "எப்போதும்"],
    },
  },
  "4": {
    en: {
      text: "Can you explain things clearly to others?",
      options: ["I struggle", "A little", "Mostly yes", "Very well"],
    },
    ta: {
      text: "மற்றவர்களுக்கு தெளிவாக விளக்க முடியுமா?",
      options: ["கஷ்டமாக உள்ளது", "கொஞ்சம்", "பெரும்பாலும் ஆம்", "மிகவும் நன்றாக"],
    },
  },
  "5": {
    en: {
      text: "Do you like guiding or leading a group?",
      options: [
        "I prefer to follow",
        "Sometimes",
        "I lead when needed",
        "Always a leader",
      ],
    },
    ta: {
      text: "குழுவை வழிநடத்துவது உங்களுக்கு பிடிக்குமா?",
      options: [
        "பின்தொடர விரும்புகிறேன்",
        "சில நேரம்",
        "தேவைப்படும்போது",
        "எப்போதும் தலைவன்/தலைவி",
      ],
    },
  },
  "6": {
    en: {
      text: "Can you learn new apps and technology quickly?",
      options: ["Very difficult", "Takes time", "Fairly fast", "Very fast"],
    },
    ta: {
      text: "புதிய செயலிகள் மற்றும் தொழில்நுட்பம் விரைவாக கற்க முடியுமா?",
      options: ["மிகவும் கஷ்டம்", "நேரம் எடுக்கும்", "பரவாயில்லை", "மிக விரைவாக"],
    },
  },
  "7": {
    en: {
      text: "Do you enjoy working with technology, apps, or websites?",
      options: [
        "Not interested",
        "A little",
        "Yes I enjoy it",
        "Very passionate",
      ],
    },
    ta: {
      text: "தொழில்நுட்பம், செயலிகள் அல்லது வலைத்தளங்களுடன் வேலை செய்ய விரும்புகிறீர்களா?",
      options: ["ஆர்வமில்லை", "கொஞ்சம்", "ஆம், மகிழ்ச்சியாக உள்ளது", "மிகவும் ஆர்வமாக"],
    },
  },
  "8": {
    en: {
      text: "Do you enjoy drawing, designing, or creating visual things?",
      options: ["Not really", "A little", "I enjoy it", "It's my passion"],
    },
    ta: {
      text: "வரைதல், வடிவமைத்தல் அல்லது காட்சி பொருட்கள் உருவாக்குவது பிடிக்குமா?",
      options: ["அவ்வளவு இல்லை", "கொஞ்சம்", "ஆம் பிடிக்கும்", "இதுவே என் ஆர்வம்"],
    },
  },
  "9": {
    en: {
      text: "Are you interested in business, money management, or starting a company?",
      options: [
        "Not interested",
        "A little",
        "Somewhat interested",
        "Very interested",
      ],
    },
    ta: {
      text: "வியாபாரம், பணம் நிர்வாகம் அல்லது நிறுவனம் தொடங்குவதில் ஆர்வம் உள்ளதா?",
      options: ["ஆர்வமில்லை", "கொஞ்சம்", "சிறிது ஆர்வம்", "மிகவும் ஆர்வம்"],
    },
  },
  "10": {
    en: {
      text: "Do you enjoy helping people, teaching, or doing community work?",
      options: [
        "Prefer solo work",
        "Sometimes",
        "I enjoy helping others",
        "It's my calling",
      ],
    },
    ta: {
      text: "மனிதர்களுக்கு உதவுவது, கற்பிப்பது அல்லது சமூக சேவை செய்வது பிடிக்குமா?",
      options: [
        "தனியாக வேலை செய்ய விரும்புகிறேன்",
        "சில நேரம்",
        "மற்றவர்களுக்கு உதவுவது பிடிக்கும்",
        "இதுவே என் இலட்சியம்",
      ],
    },
  },
  "11": {
    en: {
      text: "Are you excited about science, research, or solving real-world problems?",
      options: [
        "Not really",
        "A little",
        "I find it interesting",
        "Deeply passionate",
      ],
    },
    ta: {
      text: "அறிவியல், ஆராய்ச்சி அல்லது உண்மையான சிக்கல்களை தீர்ப்பதில் ஆர்வம் உள்ளதா?",
      options: ["அவ்வளவு இல்லை", "கொஞ்சம்", "சுவாரஸ்யமாக உள்ளது", "மிகவும் ஆர்வமாக"],
    },
  },
  "12": {
    en: {
      text: "Would you like to build apps or digital products that help people?",
      options: ["Not for me", "Maybe", "Yes I'd enjoy that", "Absolutely yes"],
    },
    ta: {
      text: "மனிதர்களுக்கு உதவும் செயலிகள் அல்லது டிஜிட்டல் தயாரிப்புகள் உருவாக்க விரும்புகிறீர்களா?",
      options: ["என்னால் ஒத்துவராது", "ஒருவேளை", "ஆம், ஆர்வமாக உள்ளது", "நிச்சயமாக ஆம்"],
    },
  },
};

export function getQuestionTranslation(
  questionId: string | number,
  lang: "en" | "ta",
) {
  const key = String(questionId);
  const entry = QUESTION_TRANSLATIONS[key];
  if (!entry) return null;
  return entry[lang];
}
