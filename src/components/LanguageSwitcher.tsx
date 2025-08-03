// components/LanguageSwitcher.tsx

"use client";

import { useTranslation } from "react-i18next";
import i18n from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng); // đảm bảo i18n này đúng file config
  };

  return (
    <div className="flex gap-2">
      <button onClick={() => changeLanguage("la")}>Lao</button>
      <button onClick={() => changeLanguage("en")}>English</button>
    </div>
  );
}
