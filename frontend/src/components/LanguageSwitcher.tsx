import { useTranslation } from "react-i18next";

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const chinese = i18n.language === "zh";
  const label = t(chinese ? "language.switchToEnglish" : "language.switchToChinese");

  return (
    <button
      type="button"
      className="btn btn-icon"
      aria-label={label}
      title={label}
      onClick={() => i18n.changeLanguage(chinese ? "en" : "zh")}
    >
      {chinese ? "EN" : "中"}
    </button>
  );
}
