import { useLanguage } from "@/contexts/LanguageContext";
import { Language } from "@/lib/translations";

export default function LanguageChooser() {
  const { language, setLanguage } = useLanguage();

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'it', label: 'IT' },
  ];

  return (
    <div className="flex items-center gap-1 bg-white dark:bg-black border border-black dark:border-white">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={`px-2 py-1 text-xs transition-colors duration-200 ${
            language === lang.code
              ? 'bg-black dark:bg-white text-white dark:text-black font-bold'
              : 'bg-white dark:bg-black text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          data-testid={`language-${lang.code}`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}
