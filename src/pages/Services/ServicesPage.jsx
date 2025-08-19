import React from "react";
import { Link } from "react-router-dom";
import IconImplant from "src/assets/Icon/IconImplant";
import IconMediaPlay from "src/assets/Icon/IconMediaPlay";
import ServiceCard from "src/components/ServiceCard";
import clientVideo from "src/assets/videos/client-video.gif";
import SpecialistsSection from "../Home/Sections/SpecialistsSection";
import FaqSection from "../Home/Sections/FaqSection";
import { useTranslation } from "react-i18next";

const ServicesPage = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen ">
      <div className="flex flex-col mt-[7.5rem]">
        {/* Services Cards */}
        <div className="container linearGradiant rounded-xl">
          {/* Header Text */}
          <div className="flex flex-col items-center md:text-center gap-4">
            <h2 className="text-64 font-bold">{t("services")}</h2>
            <p className="text-18 font-light">{t("servicesPageDescription")}</p>
          </div>
          {/* Cards */}
          <div className=" w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4 px-4 mt-10">
            {Array.from({ length: 6 }, (_, index) => {
              if (index < 3) {
                return (
                  <ServiceCard
                    containerClass="h-full shadow-sm w-full bg-white rounded-xl p-4 flex flex-col items-center gap-2 text-center"
                    title={`introCardTitle${index + 1}`}
                    description={`introCardDescription${index + 1}`}
                    linkTitle="learn more">
                    <IconImplant className="size-10 text-white fill-white" />
                  </ServiceCard>
                );
              } else {
                return (
                  <ServiceCard
                    containerClass="h-full shadow-sm w-full bg-white rounded-xl p-4 flex flex-col items-center gap-2 text-center"
                    title={`introCardTitle${index - 2}`}
                    description={`introCardDescription${index - 2}`}
                    linkTitle="learn more">
                    <IconImplant className="size-10 text-white fill-white" />
                  </ServiceCard>
                );
              }
            })}
          </div>
        </div>

        {/* Request Appoitment */}
        <div className="bg-dark-blue w-full mt-[7.5rem]">
          <div className="container flex py-10 md:flex-row flex-col gap-8">
            {/* Text */}
            <div className="flex-[3] flex flex-col gap-4 text-white">
              <h3 className="text-42 font-bold">
                {t("servicesPageAppointmentTitle")}
              </h3>

              <p className="max-w-[50ch] ">
                {t("servicesPageAppointmentDescription")}
              </p>

              <Link
                to="/contact"
                className="btn bg-mid-blue text-white w-fit mt-4">
                {t("book an appointment")}
              </Link>
            </div>
            {/* Submit Form */}
            <div className="flex-[2] ">
              <div className="bg-white rounded-xl flex flex-col items-center p-6 gap-8 h-full w-[450px] max-w-full">
                <span className="text-24 mb-2 font-semibold">
                  {t("request appointment")}
                </span>

                <input
                  type="text"
                  placeholder={t("full name")}
                  className="p-2 rounded-md w-full border"
                />
                <input
                  type="text"
                  placeholder={t("phone number")}
                  className="p-2 rounded-md w-full border"
                />
                <input
                  type="text"
                  placeholder={t("email address")}
                  className="p-2 rounded-md w-full border"
                />

                <button className="btn bg-mid-blue">{t("submit")}</button>
              </div>
            </div>
          </div>
        </div>

        {/* Watch Video */}
        <div className="pt-[7.5rem] container">
          <div className="flex flex-col items-center md:text-center gap-6">
            <h2 className="text-42 font-bold">{t("bookingSectionTitle3")}</h2>

            <p className="text-18 font-light">
              {t("bookingSectionDescription3")}
            </p>

            <div className="w-full flex flex-col items-center gap-8">
              <div className="w-full relative group cursor-pointer">
                <img
                  src={clientVideo}
                  className="w-full h-[400px] object-cover rounded-xl"
                  alt=""
                />
                <IconMediaPlay className="absolute group-hover:text-gray-100 transition-colors  top-1/2 left-1/2 size-12 translate-x-[-50%] translate-y-[-50%] border-white text-white border rounded-full p-2" />
              </div>

              <button disabled className="btn bg-mid-blue w-fit">
                {t("watch playlist")}
              </button>
            </div>
          </div>
        </div>

        {/* Our Specialists */}
        <SpecialistsSection />

        {/* Faq */}
        <FaqSection />
      </div>
    </div>
  );
};

export default ServicesPage;
