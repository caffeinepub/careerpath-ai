# CareerPath AI

## Current State
A career guidance web application for college students/job seekers. Features:
- Skill assessment quiz (6 questions) and interest questionnaire (6 questions)
- Career matching algorithm with 10 career profiles
- Results page with SkillRadarChart (recharts), salary estimates, comparison modal
- Educational roadmap, Resume Builder, RoadmapPage
- All UI currently English-only
- No user authentication/login
- Assessment questions are somewhat complex in English

## Requested Changes (Diff)

### Add
- **Tamil language support**: Language toggle button (Tamil / English) visible on all pages. All UI labels, navigation text, question text, answer options, result labels, and button text must be available in Tamil. Store language preference in localStorage.
- **Tamil translations**: Full translation for all assessment questions, answer options, feature labels, navigation, result messages, career names, page titles.
- **Unique Login/Register page**: A visually distinct login page with a Tamil-accented design identity — before users start the quiz, they can optionally create a simple account (name + email + password stored in backend). After login, user's name shown in header. Backend must support registerUser, loginUser, getUser endpoints.
- **Simplified / User-Friendly question wording**: Rewrite all 12 questions and answer options so they are clear, short, and easy to understand for Tamil Nadu college students — avoid complex vocabulary. Add Tamil translations for all questions and options.

### Modify
- **SkillRadarChart**: Skill labels on the chart should respect the current language (Tamil or English). Show Tamil label names when Tamil mode is active.
- **LandingPage**: Add language toggle (EN | தமிழ்) in header. Translate hero title, subtitle, feature cards, step descriptions, and CTA buttons.
- **QuizScreen**: Show questions and options in selected language. Progress bar labels in selected language.
- **ResultsPage**: Career match labels, section titles, compare hint text in selected language.
- **RoadmapPage**: Section headings in selected language.
- **App.tsx**: Add optional login screen before landing. Pass language state globally via context.

### Remove
- Nothing removed

## Implementation Plan
1. Create `LanguageContext.tsx` — provides `lang` ("en" | "ta") and `setLang` toggle, persisted to localStorage.
2. Create `translations.ts` — full EN/TA strings for all UI labels (navigation, quiz phases, buttons, result text, feature cards, steps).
3. Create `questionTranslations.ts` — Tamil translations for all 12 questions and their answer options, keyed by question ID.
4. Add authorization component and create `LoginPage.tsx` — unique visually-rich Tamil-themed login/register page. Shows before LandingPage if user not logged in (optional — user can skip login and continue as guest).
5. Update `LandingPage.tsx` — language toggle in header, all text from translations.
6. Update `QuizScreen.tsx` — questions and options rendered from translation map based on lang.
7. Update `SkillRadarChart.tsx` — skill axis labels from translations based on lang.
8. Update `ResultsPage.tsx`, `RoadmapPage.tsx` — section headers and labels from translations.
9. Update `App.tsx` — wrap with LanguageProvider, add optional login screen state.
