import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import zh from "./locales/zh.json";

const languageKey = "mdImageReplacerLanguage";
const saved = localStorage.getItem(languageKey);
const language = (saved || navigator.language).toLowerCase().startsWith("zh")
  ? "zh"
  : "en";

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, zh: { translation: zh } },
  lng: language,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

function updateDocument() {
  document.documentElement.lang = i18n.language;
  document.title = i18n.t("app.title");
}

updateDocument();
i18n.on("languageChanged", (lng) => {
  localStorage.setItem(languageKey, lng);
  updateDocument();
});

export default i18n;
