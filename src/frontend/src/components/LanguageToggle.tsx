import { useLanguage } from "../context/LanguageContext";

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center rounded-full border border-border bg-card/80 backdrop-blur-sm overflow-hidden text-xs font-semibold shadow-xs">
      <button
        type="button"
        onClick={() => setLang("en")}
        className={
          lang === "en"
            ? "px-3 py-1.5 bg-primary text-primary-foreground transition-colors"
            : "px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors"
        }
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang("ta")}
        className={
          lang === "ta"
            ? "px-3 py-1.5 bg-primary text-primary-foreground transition-colors"
            : "px-3 py-1.5 text-muted-foreground hover:text-foreground transition-colors"
        }
        aria-label="Switch to Tamil"
        style={{ fontFamily: "'Noto Sans Tamil', sans-serif" }}
      >
        தமிழ்
      </button>
    </div>
  );
}
