import React from "react";
import IconLinkedin from "src/assets/Icon/IconLinkedin";
import IconPhoneCall from "src/assets/Icon/IconPhoneCall";
import heroBg1 from "src/assets/images/hero-image.png";
import heroBg2 from "src/assets/images/hero-image-2.png";
import heroBg4 from "src/assets/images/hero-image-4.jpg";
import avatar from "src/assets/images/hero-avatar.png";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Link } from "react-router-dom";

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <header className="flex container items-center pt-10 md:flex-row flex-col gap-6">
      {/* Text Side */}
      <div className="flex flex-col gap-10 flex-1">
        <h3 className="md:text-46 text-42 font-bold">
          {t("wellcomeTextHeroSection")}
        </h3>
        <p className="max-w-[50ch] text-justify md:text-start">
          {t("wellcomeDescriptionHeroSection")}
        </p>

        <div className="flex gap-4 ">
          <button className="btn bg-mid-blue text-white whitespace-nowrap">
            <Link to="/contact" className="md:block hidden">
              {t("book an appointment")}
            </Link>
            <span className="md:hidden block">{t("get Started")}</span>
          </button>
          <div className="flex md:gap-3 gap-2  items-center">
            <i className="border border-mid-blue rounded-lg p-1">
              <IconPhoneCall className=" md:size-10 size-8 text-mid-blue linearGradiant p-1 rounded-md" />
            </i>
            <div className="flex flex-col justify-between md:text-16 text-14">
              <span className="text-mid-blue font-bold">
                {t("emergency24")}
              </span>
              <span className="text-dark-blue">0900-78601</span>
            </div>
          </div>
        </div>
        {/* Commnet Card */}

        <div className="flex flex-col shadow-cus rounded-xl p-3 gap-4 w-fit max-w-full md:w-[480px]">
          {/* Head */}
          <div className="flex justify-between items-center">
            <div className="flex gap-2">
              <img src={avatar} alt="" className="size-12  rounded-full" />
              <div className="flex flex-col justify-between">
                <span className="font-bold">{t("clientTitle1")}</span>
                <span className="text-14">Sr Dental</span>
              </div>
            </div>

            <IconLinkedin className="size-7 rounded-md text-white bg-mid-blue p-1" />
          </div>
          {/* body */}
          <div className="md:text-16 text-14">
            <p>{t("clientDescription1")}</p>
          </div>
        </div>
      </div>
      {/* Image */}
      <div className="flex-1 overflow-hidden aspect-square  w-full">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          dir="rtl"
          className="rounded-xl ">
          <SwiperSlide className="size-full">
            <img
              src={heroBg1}
              alt="slide1"
              className=" md:rounded-s-full rounded-xl size-full"
            />
          </SwiperSlide>
          <SwiperSlide className="size-full">
            <img
              src={heroBg2}
              alt="slide1"
              className=" md:rounded-s-full rounded-xl size-full"
            />
          </SwiperSlide>

          <SwiperSlide className="size-full">
            <img
              src={heroBg4}
              alt="slide1"
              className=" md:rounded-s-full rounded-xl size-full"
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </header>
  );
};

export default HeroSection;
