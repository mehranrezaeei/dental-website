import React from "react";
import aboutusImg from "src/assets/images/aboutus-image.png";
import techImg from "src/assets/images/tech-image.png";
import IntroCards from "../Home/Sections/IntroCards";
import clientVideo from "src/assets/videos/client-video.gif";
import IconMediaPlay from "src/assets/Icon/IconMediaPlay";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

const AboutUs = () => {
  const { t } = useTranslation();

  return (
    <div className="mt-[7.5rem]">
      <div className="container flex flex-col">
        {/* Header Text */}
        <h1 className="text-64 font-bold text-center mb-4">{t("about us")}</h1>

        {/* Aboutus TExt */}
        <div className="flex gap-6 mt-20 md:flex-row flex-col">
          {/* text */}
          <div className="flex-[3] flex flex-col gap-4">
            <h3 className="text-42 font-semibold">{t("our mission")}</h3>
            <p className="max-w-[66ch] text-18">
              {t("aboutUsPageDescriptionP1")}
            </p>
            <span className="font-semibold text-18">
              {t("aboutUsPageDescriptionP2")}
            </span>
            <p className="max-w-[66ch] text-18">
              {t("aboutUsPageDescriptionP3")}
            </p>
          </div>
          {/* Image */}
          <div className="flex-[2]">
            <img src={aboutusImg} alt="" />
          </div>
        </div>

        {/* Meet Our Specialists */}
        <div className="flex flex-col mt-[7.5rem]">
          <div className="flex flex-col items-center md:text-center gap-4">
            <h2 className="text-42 font-bold">{t("meet our specialists")}</h2>
            <p className="text-18 font-light">
              {t("clientSectionDescription")}
            </p>
          </div>

          <div className="flex flex-col mt-16">
            {/* Card */}
            {Array.from({ length: 4 }, (_, index) => {
              return (
                <>
                  <div className="flex gap-8  my-10 md:flex-row flex-col md:bg-white bg-light-blue md:p-0 p-6 rounded-xl">
                    <img src={aboutusImg} alt="" className="h-[350px]" />
                    <div className="flex flex-col gap-4 py-4">
                      {/* Head */}
                      <div className="flex gap-x-4 md:flex-row flex-col">
                        <span className="font-bold text-18 max-w-[30ch]">
                          {t("doctorTitle")}
                        </span>
                        <span className="font-light">{t("doctorExpert")}</span>
                      </div>
                      {/* Body */}
                      <p className="max-w-[66ch]">{t("doctorDescription")}</p>
                      <div className="w-full flex md:justify-start justify-center mt-auto">
                        <Link to="/contact" className="btn bg-mid-blue w-fit">
                          {t("book an appointment")}
                        </Link>
                      </div>
                    </div>
                  </div>
                  <hr />
                </>
              );
            })}
          </div>
        </div>

        {/* Latest Technology */}
        <div className="mt-[7.5rem] flex flex-col ">
          {/* Header Text */}
          <div className="flex flex-col items-center md:text-center gap-4">
            <h2 className="text-42 font-bold">{t("aboutUsPageTechTitle")}</h2>
            <p className="text-18 font-light">
              {t("aboutUsPageTechDescription")}
            </p>
          </div>

          {/* body  */}
          <div className="flex gap-6 mt-20 md:flex-row flex-col ">
            <div className="flex flex-[2]">
              <img src={techImg} alt="" />
            </div>
            <div className="flex flex-[3] flex-col gap-4">
              <h6 className="font-bold text-24">
                {t("aboutUsPageTechTitle2")}
              </h6>
              <p className="max-w-[66ch]">
                {t("aboutUsPageTechDescriptionP1")}
                <br />
                <br />
                {t("aboutUsPageTechDescriptionP2")}
                <br />
                <br />
                {t("aboutUsPageTechDescriptionP1")}
              </p>
            </div>
          </div>
        </div>

        {/* Services Cards */}
        <IntroCards containerClass="w-full bg-dark-blue px-6 py-8 md:rounded-lg mt-[7.5rem]" />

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

              <button className="btn bg-mid-blue w-fit">
                {t("watch playlist")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
