"use client";

import { useLang } from "@/context/LanguageContext";

export default function LangToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center gap-1 border border-ink/15 px-1 py-1">
      <button
        onClick={() => setLang("en")}
        className={`font-body text-xs tracking-widest px-2 py-0.5 transition-colors ${
          lang === "en"
            ? "bg-ink text-paper"
            : "text-ink/40 hover:text-ink"
        }`}
      >
        EN
      </button>
      <span className="text-ink/15 text-xs">|</span>
      <button
        onClick={() => setLang("vi")}
        className={`font-body text-xs tracking-widest px-2 py-0.5 transition-colors ${
          lang === "vi"
            ? "bg-ink text-paper"
            : "text-ink/40 hover:text-ink"
        }`}
      >
        VI
      </button>
    </div>
  );
}
