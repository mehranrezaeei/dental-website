import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
// Images
import avatar from "src/assets/images/hero-avatar.png";
import IconStarBold from "src/assets/Icon/IconStarBold";
import IconArrowLeft from "src/assets/Icon/IconArrowLeft";
import IconArrowRight from "src/assets/Icon/IconArrowRight";
import { useTranslation } from "react-i18next";

const ClientsSection = () => {
  const swiperRef = useRef(null);
  const { t } = useTranslation();

  return (
    <div className="w-full  py-12 mt-[7.5rem]">
      <div className="container flex flex-col items-center">
        {/* Text Part */}
        <div className="flex flex-col items-center md:text-center gap-4">
          <h2 className="text-42 font-bold">{t("clientSectionTitle")}</h2>
          <p className="text-18 font-light">{t("clientSectionDescription")}</p>
        </div>

        {/* Slider */}
        <div className="w-full h-[290px] mt-10 ">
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
                <SwiperSlide className="p-4">
                  <div className="h-full  w-full min-w-[250px]  rounded-xl bg-white shadow-lg  flex flex-col p-5 justify-between">
                    <div className="w-full flex gap-3">
                      <img
                        src={avatar}
                        alt=""
                        className="size-12 rounded-full"
                      />
                      <div className="flex flex-col justify-between">
                        <span className="text-18 ">{t("clientTitle1")}</span>
                        <div className="flex items-center">
                          {Array.from({ length: 5 }, (item, index) => {
                            return (
                              <IconStarBold className="size-5 text-orange-400" />
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <p>{t("clientDescription1")}</p>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>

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
        </div>
      </div>
    </div>
  );
};

export default ClientsSection;
