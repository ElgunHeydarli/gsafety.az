import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import ServicesCard from "../../../ui/ServicesCard";
import { Autoplay } from "swiper/modules";
import useGetRequest from "../../../api/customRequest";
import { Loader } from "../../../ui/Loader";
import { ServicesInterfaceFeature } from "../../../api/types";

const Services: React.FC = () => {
  const { innerData, dataLoading, dataError } = useGetRequest<{
    services: ServicesInterfaceFeature[];
  }>("services", "services_data_new_feature_key");
  const data = innerData?.services ?? [];

  const swiperRef = React.useRef<any>(null);

  const slideNext = () => swiperRef?.current?.slideNext();
  const slidePrev = () => swiperRef?.current?.slidePrev();

  if (dataLoading) return <Loader />;
  if (dataError) return <p>Fetched categories Error</p>;
  return (
    data &&
    data.length > 0 && (
      <div className="services-wrapper">
        <div className="services">
          <Swiper
            modules={[Autoplay]}
            autoplay={{
              delay: 2000,
            }}
            speed={2000}
            ref={swiperRef}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            breakpoints={{
              968: {
                slidesPerView: 4.2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3.2,
                spaceBetween: 18,
              },
              568: {
                slidesPerView: 2.2,
                spaceBetween: 16,
              },
              468: {
                slidesPerView: 1.2,
                spaceBetween: 12,
              },
            }}
          >
            {data?.map((data: any) => (
              <SwiperSlide key={data?.id}>
                <ServicesCard data={data} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="custom-buttons">
            <button type="button" onClick={slidePrev}>
              <img src="/prev.svg" alt="" />
            </button>
            <button type="button" onClick={slideNext}>
              <img src="/next.svg" alt="" />
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default Services;
