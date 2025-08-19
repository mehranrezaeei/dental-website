import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import IconTeeth from "src/assets/Icon/IconTeeth";

const ServiceCard = ({
  children,
  title,
  description,
  linkTitle,
  linkUrl,
  containerClass = "h-full shadow-sm w-full bg-white rounded-xl p-4 flex flex-col items-center gap-2 text-center",
}) => {
  const { t } = useTranslation();
  return (
    <div className={containerClass}>
      <div className="bg-sky-blue p-2 rounded-full w-fit">{children}</div>
      <h6 className="text-18 font-bold">{t(title)}</h6>
      <p className="font-light">{t(description)}</p>
      <Link to={linkUrl} className="underline underline-offset-2 mt-auto">
        {t(linkTitle)}
      </Link>
    </div>
  );
};

export default ServiceCard;
