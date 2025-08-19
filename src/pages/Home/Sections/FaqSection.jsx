import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import IconMinus from "src/assets/Icon/IconMinus";
import IconPlus from "src/assets/Icon/IconPlus";
import bgImage from "src/assets/images/contact-image.png";

const faqs = [
  {
    id: "1",
    question: "Can I see who reads my email campaigns?",
    awnser:
      "Lorem ipsum dolor sit amet consectetur. Convallis cras placerat dignissim aliquam massa. Aliquet volutpat rhoncus in convallis consectetur. Cras adipiscing volutpat non hac enim odio enim.",
  },
  {
    id: "2",
    question: "Can I see who reads my email campaigns?",
    awnser:
      "Lorem ipsum dolor sit amet consectetur. Convallis cras placerat dignissim aliquam massa. Aliquet volutpat rhoncus in convallis consectetur. Cras adipiscing volutpat non hac enim odio enim.",
  },
  {
    id: "3",
    question: "Can I see who reads my email campaigns?",
    awnser:
      "Lorem ipsum dolor sit amet consectetur. Convallis cras placerat dignissim aliquam massa. Aliquet volutpat rhoncus in convallis consectetur. Cras adipiscing volutpat non hac enim odio enim.",
  },
  {
    id: "4",
    question: "Can I see who reads my email campaigns?",
    awnser:
      "Lorem ipsum dolor sit amet consectetur. Convallis cras placerat dignissim aliquam massa. Aliquet volutpat rhoncus in convallis consectetur. Cras adipiscing volutpat non hac enim odio enim.",
  },
];

const FaqSection = () => {
  const [isAcordianActive, setIsAcordianActive] = useState("");
  const { t } = useTranslation();

  return (
    <div className="w-full my-[7.5rem]">
      <div className="flex flex-col gap-8 w-full">
        {/* Header */}
        <div className="flex flex-col gap-2 justify-center md:text-center container">
          <h2 className="text-42 font-bold">{t("faqSectionTitle")}</h2>
          <p className="text-18 font-light">{t("faqSectionDescription")}</p>
        </div>

        {/* Body */}
        <div className="flex flex-col items-center container">
          {/* Acordian */}
          {faqs.map((item, index) => {
            return (
              <div
                className={`flex flex-col text-18 md:w-[650px] w-full select-none rounded-xl  md:px-6 cursor-pointer transition-colors overflow-hidden ${isAcordianActive === item.id ? "bg-mid-blue text-white" : "bg-white text-dark-blue"}`}
                onClick={() =>
                  setIsAcordianActive(
                    item.id === isAcordianActive ? "" : item.id
                  )
                }>
                <div className="flex justify-between py-4 border-b px-4">
                  <h6>{t("faqQuestion")}</h6>
                  {item.id === isAcordianActive ? (
                    <IconMinus className="size-7" />
                  ) : (
                    <IconPlus className="size-7" />
                  )}
                </div>

                <p
                  className={` overflow-hidden transition-all text-white px-4  ${isAcordianActive === item.id ? "max-h-[400px] py-4" : "max-h-0 h-0"}`}>
                  {t("faqAwnser")}
                </p>
              </div>
            );
          })}
        </div>

        {/* Ads */}
        <div className="w-full bg-dark-blue p-8 md:rounded-xl flex mt-[7.5rem] justify-between md:flex-row flex-col md:container gap-6">
          <div className="flex flex-col gap-2 text-white flex-[3]">
            <h2 className="text-42 font-bold ">{t("faqAdsTitle")}</h2>
            <p className="text-18 font-light">{t("faqAdsDescription")}</p>

            <Link className="btn bg-mid-blue w-fit mt-auto">
              {t("learn more")}
            </Link>
          </div>

          <div className="flex-[2]  justify-end flex">
            <img
              src={bgImage}
              alt=""
              className="h-[280px] aspect-square md:w-auto w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
