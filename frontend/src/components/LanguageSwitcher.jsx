import { useLanguage } from "../context/LanguageContext";

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  const toggleLanguage = () => {
    setLang(lang === "en" ? "de" : "en");
  };

  return (
    <button
      onClick={toggleLanguage}
      className="px-2 py-1 border border-primary rounded text-primary hover:bg-primary hover:text-white transition"
    >
      {lang.toUpperCase()}
    </button>
  );
};

export default LanguageSwitcher;
