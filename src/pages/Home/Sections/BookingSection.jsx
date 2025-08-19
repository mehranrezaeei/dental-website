import React from "react";
import { Link } from "react-router-dom";
import IconSheild from "src/assets/Icon/IconSheild";
import bgImage from "src/assets/images/contact-image.png";
import bgImage2 from "src/assets/images/booking-image-1.png";
import clientVideo from "src/assets/videos/client-video.gif";
import smileImage from "src/assets/images/smile-image.png";
import IconMediaPlay from "src/assets/Icon/IconMediaPlay";
import { useTranslation } from "react-i18next";

const BookingSection = () => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col  gap-16 mb-[7.5rem] ">
      {/* section 1 */}
      <div className="bg-light-blue md:px-14 py-16  md:container w-full">
        <div className="md:w-full container flex md:flex-row flex-col gap-6">
          <div className="flex-1 md:order-1 order-2">
            <img src={bgImage2} alt="" className="" />
          </div>

          <div className="flex-1 flex flex-col gap-4 md:order-2 order-1">
            <h3 className="text-36 font-bold">{t("bookingSectionTitle")}</h3>

            <p className="max-w-[50ch] font-light">
              {t("bookingSectionDescription")}
            </p>

            <ul className="flex flex-col gap-2">
              {Array.from({ length: 4 }, (_, index) => {
                return (
                  <li className="flex items-center gap-4">
                    <IconSheild />
                    {t(`bookingSectionItem${index + 1}`)}
                  </li>
                );
              })}
            </ul>

            <Link to="/contact" className="btn bg-mid-blue text-white w-fit">
              {t("book an appointment")}
            </Link>
          </div>
        </div>
      </div>

      {/* section 2 */}
      <div className=" pt-[7.5rem]  container ">
        <div className="flex md:flex-row flex-col gap-6">
          <div className="flex-1 flex flex-col gap-4">
            <h3 className="text-36 font-bold max-w-[30ch]">
              {t("bookingSectionTitle2")}
            </h3>

            <p className="max-w-[50ch] ">{t("bookingSectionDescription2")}</p>

            <Link
              to="/contact"
              className="btn bg-mid-blue text-white w-fit mt-4">
              {t("book an appointment")}
            </Link>
          </div>

          {/* Image */}
          <div className="md:w-[400px] w-full h-[300px] relative after:content-normal  after:-top-4 after:-right-4 after:w-full after:h-full after:bg-sky-blue z-[1] after:linearGradiant after:rounded-xl md:after:absolute after:hidden">
            <img
              src={smileImage}
              alt=""
              className="w-full rounded-xl z-10 absolute h-full"
            />
          </div>
        </div>
      </div>

      {/* Section 3 */}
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
  );
};

export default BookingSection;
