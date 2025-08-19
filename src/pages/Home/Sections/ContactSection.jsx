import React from "react";
import { useTranslation } from "react-i18next";

import bgImage from "src/assets/images/contact-image.png";

const ContactSection = () => {
  const { t } = useTranslation();

  return (
    <div className="container flex items-center py-[7.5rem] md:flex-row flex-col gap-6">
      <div className="flex flex-col gap-10 flex-1">
        <h3 className="md:text-46 text-42 font-bold">
          {t("contactSectionTitle")}
        </h3>
        <p className="max-w-[50ch] md:text-start text-justify">
          {t("contactSectionDescription")}
        </p>

        <div>
          <div className="border rounded-lg overflow-hidden flex md:w-[500px] w-full">
            <input
              type="text"
              placeholder={t("enterPhoneN")}
              className="w-full p-2 bg-transparent "
            />
            <button className="btn bg-mid-blue ">{t("submit")}</button>
          </div>
        </div>
      </div>
      {/* Image */}
      <div className=" flex-1 flex justify-center w-full">
        <div className="w-[400px] h-[360px] relative after:content-normal after:absolute after:-top-4 after:-right-4 md:after:block after:hidden after:w-full after:h-full after:bg-sky-blue z-[1] after:linearGradiant after:rounded-xl">
          <img
            src={bgImage}
            alt=""
            className="w-full rounded-xl z-10 absolute h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
