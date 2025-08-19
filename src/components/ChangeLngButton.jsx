import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import IconRefresh from "src/assets/Icon/IconRefresh";

const ChangeLngButton = () => {
  const [isToggled, setIsToggled] = useState(false);
  const { i18n } = useTranslation();
  const availableLanguages = ["en", "fa"];

  const currentLang = localStorage.getItem("langTheme");

  const changeLanguageFn = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("langTheme", lng);
    // document.querySelector("html")
  };

  useEffect(() => {
    const dir = i18n.dir(i18n.language);
    document.documentElement.dir = dir;
  }, [i18n, i18n.language]);
  
  return (
    <div
      className={`relative flex items-center justify-center w-12 h-10 bg-white ${isToggled && "shadow-none rounded-none"} shadow-md   rounded-md ms-2 cursor-pointer`}
      onClick={() => setIsToggled(!isToggled)}>
      <span className="font-bold text-mid-blue">{currentLang}</span>

      <div
        className={`absolute top-[100%] start-0  bg-white w-12 h-10 items-center justify-center ${isToggled ? "flex" : "hidden overflow-hidden"}`}
        onClick={() => changeLanguageFn(currentLang == "fa" ? "en" : "fa")}>
        <span>{currentLang == "fa" ? "en" : "fa"}</span>
      </div>
    </div>
  );
};

export default ChangeLngButton;
