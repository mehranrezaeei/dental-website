import React, { useRef } from "react";
import { Link } from "react-router-dom";
import article from "src/assets/images/article-image-1.png";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";
import avatar from "src/assets/images/hero-avatar.png";
import { Navigation } from "swiper/modules";

import IconStarBold from "src/assets/Icon/IconStarBold";
import IconArrowLeft from "src/assets/Icon/IconArrowLeft";
import IconArrowRight from "src/assets/Icon/IconArrowRight";
import { useTranslation } from "react-i18next";
const ArticlesSection = () => {
  const swiperRef = useRef(null);
  const { t } = useTranslation();

  return (
    <div className="w-full mt-[7.5rem]">
      <div className="container flex flex-col">
        {/* Header */}
        <div className="flex justify-between ">
          <div className="flex flex-col gap-3">
            <h2 className="text-42 font-bold">{t("articleSectionTitle")}</h2>
            <p className="text-18 font-light">
              {t("articleSectionDescription")}
            </p>
          </div>

          <Link className="btn bg-mid-blue h-fit mt-auto md:block hidden">
            {t("view all")}
          </Link>
        </div>

        {/* Body */}
        <div className="  mt-8">
          {/* Cards */}
          <div className=" flex-wrap gap-y-4 justify-between md:flex hidden">
            {Array.from({ length: 8 }, (item, index) => {
              return (
                <div
                  key={index}
                  className="p-4 bg-light-blue rounded-xl shadow-sm flex flex-col w-[300px] gap-3">
                  <img src={article} className="w-full h-[250px]" alt="" />
                  {/* Category */}
                  <span className="btn bg-dark-blue w-fit h-fit">
                    {t("self care")}
                  </span>
                  {/* Title */}
                  <h4 className="text-18 font-bold"> {t("articleTitle1")}</h4>
                  {/* Description */}
                  <p>{t("articleDescription1")}</p>
                  {/* Author */}
                  <span className="text-right text-14">
                    {t("articleAuthor1")}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="md:hidden block">
            <Swiper
              modules={[Navigation]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper; // Store swiper instance
              }}
              className="h-full w-full"
              slidesPerView={1}
              spaceBetween={30}
              dir="rtl"
              breakpoints={{
                768: {
                  slidesPerView: 3,
                  spaceBetween: 30,
                },
              }}>
              {Array.from({ length: 4 }, (_) => {
                return (
                  <SwiperSlide>
                    <div className="p-4 bg-light-blue rounded-xl shadow-sm flex flex-col md:w-[300px] gap-3">
                      <img src={article} className="w-full h-[250px]" alt="" />
                      {/* Category */}
                      <span className="btn bg-dark-blue w-fit h-fit">
                        {t("self care")}
                      </span>
                      {/* Title */}
                      <h4 className="text-18 font-bold">
                        {t("articleDescription1")}
                      </h4>
                      {/* Description */}
                      <p>{t("articleDescription1")}</p>
                      {/* Author */}
                      <span className="text-right text-14">
                        {t("articleAuthor1")}
                      </span>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>

        {/* Navigation Btn */}
        <div className="flex mt-6 gap-3 justify-center" dir="ltr">
          <button
            className="px-4 bg-white"
            onClick={() => swiperRef.current.slidePrev()}>
            <IconArrowLeft className="size-12" />
          </button>
          <button
            className="px-4 bg-white"
            onClick={() => swiperRef.current.slideNext()}>
            <IconArrowRight className="size-12" />
          </button>
        </div>

        {/* Link To See All */}
        <div className="w-full flex justify-center mt-10">
          <Link className="btn bg-mid-blue w-fit">{t("check out more")}</Link>
        </div>
      </div>
    </div>
  );
};

export default ArticlesSection;
