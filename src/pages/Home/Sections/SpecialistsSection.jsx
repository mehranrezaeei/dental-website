import React, { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
// Images
import doctorImage1 from "src/assets/images/specialists-image.png";
import IconArrowLeft from "src/assets/Icon/IconArrowLeft";
import IconArrowRight from "src/assets/Icon/IconArrowRight";
import specialist1 from "src/assets/images/specialists-image.png";
import specialist2 from "src/assets/images/specialist-2.png";
import specialist3 from "src/assets/images/specialist-3.png";
import { useTranslation } from "react-i18next";

const specialistList = [
  {
    name: "Jim Carry",
    expert: "Orthodontist.",
    image: specialist1,
  },
  {
    name: "Wade Warren",
    expert: "Endodontist.",
    image: specialist2,
  },
  {
    name: "Jenny Wilson",
    expert: "Periodontist.",
    image: specialist3,
  },
];
const SpecialistsSection = () => {
  const swiperRef = useRef(null);
  const { t } = useTranslation();

  return (
    <div className="w-full bg-light-blue py-14 mt-[7.5rem]">
      <div className="container flex flex-col items-center">
        {/* Text Part */}
        <div className="flex flex-col items-center md:text-center gap-4">
          <h2 className="text-42 font-bold">{t("meet our specialists")}</h2>
          <p className="text-18 font-light">
            {t("specialistSectionDescription")}
          </p>
        </div>

        {/* Slider */}
        <div className="w-full  mt-8">
          <Swiper
            modules={[Navigation]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper; // Store swiper instance
            }}
            className="h-[320px] flex"
            slidesPerView={1}
            spaceBetween={30}
            dir="rtl"
            breakpoints={{
              768: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
            }}>
            {Array.from({ length: 2 }, (_) => {
              return specialistList.map((item, index) => {
                return (
                  <SwiperSlide>
                    <div className="h-full shadow-sm md:w-[280px] w-full  rounded-xl overflow-hidden relative">
                      <img
                        src={item.image}
                        alt=""
                        className="w-full rounded-xl h-full"
                      />

                      <div className="flex flex-col gap-1 backdrop-blur-md text-white rounded-xl overflow-hidden absolute bottom-2 left-1/2 translate-x-[-50%] w-[80%] p-3 linearGradiant">
                        <span className="font-bold">
                          {t(`specialistTitle${index + 1}`)}
                        </span>
                        <span className="text-14">
                          {t(`specialistExpert${index + 1}`)}
                        </span>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              });
            })}
          </Swiper>

          <div className="flex mt-6 gap-3 justify-center" dir="ltr">
            <button
              className="px-4 bg-white"
              onClick={() => swiperRef.current.slidePrev()}>
              <IconArrowLeft className="size-12 " />
            </button>
            <button
              className="px-4 bg-white"
              onClick={() => swiperRef.current.slideNext()}>
              <IconArrowRight className="size-12 " />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialistsSection;
