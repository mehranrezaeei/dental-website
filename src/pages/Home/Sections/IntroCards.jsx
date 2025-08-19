import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
// import required modules
import { Pagination } from "swiper/modules";
import IconTeeth from "src/assets/Icon/IconTeeth";
import { Link } from "react-router-dom";
import IconSmile from "src/assets/Icon/IconSmile";
import IconImplant from "src/assets/Icon/IconImplant";
import ServiceCard from "src/components/ServiceCard";
import { introCardsData } from "src/constant/staticData";

const IntroCards = ({
  containerClass = "bg-light-blue md:container w-full  md:rounded-lg px-6 py-8",
}) => {
  return (
    <div className={containerClass}>
      <div className="h-[250px]">
        <Swiper
          pagination={{
            dynamicBullets: true,
          }}
          modules={[Pagination]}
          className="h-full"
          slidesPerView={1}
          spaceBetween={30}
          dir="rtl"
          breakpoints={{
            768: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
          }}>
          {introCardsData.map((item, index) => {
            return (
              <SwiperSlide>
                <ServiceCard
                  title={`introCardTitle${index + 1}`}
                  description={`introCardDescription${index + 1}`}
                  linkTitle="learn more">
                  <item.icon className="size-10 text-white" />
                </ServiceCard>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </div>
  );
};

export default IntroCards;
