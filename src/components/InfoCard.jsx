import React from "react";
import { useTranslation } from "react-i18next";

const InfoCard = ({ children, title, description }) => {
  const { t } = useTranslation();

  return (
    <div className="flex gap-2 bg-white shadow-md p-4 rounded-xl w-full items-center">
      {children && (
        <i className=" p-2 bg-mid-blue rounded-full size-fit flex items-center justify-center">
          {children}
        </i>
      )}

      <div className="flex flex-col  text-14">
        <span className="font-bold">{t(title)}</span>
        <span className="font-light">{description}</span>
      </div>
    </div>
  );
};

export default InfoCard;
