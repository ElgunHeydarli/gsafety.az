import React from "react";
import Header from "../../../components/header/Header";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import useGetRequest from "../../../api/customRequest";
import { HeroInterface } from "../../../api/types";
import { Loader } from "../../../ui/Loader";

const Hero: React.FC = () => {
  const { dataError, dataLoading, innerData } = useGetRequest<HeroInterface[]>(
    "home-heroes",
    "hero_data_key"
  );

  if (dataLoading) {
    return <Loader />;
  }

  if (dataError) {
    return <p>Fetched error</p>;
  }

  return (
    <div className="hero-wrapper">
      <div className="hero">
        <button
          type="button"
          className="scroll-button"
          onClick={() =>
            window.scrollTo({ top: 1000, left: 0, behavior: "smooth" })
          }
        >
          <img
            src="/grommet-icons_link-down.svg"
            alt="grommet-icons_link-down"
          />
        </button>
        <Header classHeader />
        <Swiper
          pagination={{
            dynamicBullets: true,
            clickable: true,
          }}
          modules={[Pagination, Autoplay]}
          autoplay={{
            delay: 5000,
          }}
          speed={1500}
          className="mySwiper"
        >
          {innerData?.map((data: HeroInterface) => (
            <SwiperSlide key={data?.id}>
              {data.image && (
                <img
                  src={data?.image}
                  alt={`${data?.id}-image`}
                  title={data?.title}
                />
              )}
              {data.video && (
                <video src={data.video} autoPlay loop playsInline muted></video>
              )}

              <div className="text-wrapper">
                <h1>{data?.title}</h1>
                <p>
                  {data?.description ??
                    "Whether you're on a construction site, in a factory, or working in high-risk environments, your safety is our top priority. At GSavety, we provide certified protective clothing and gear that not only meets international standards but also offers maximum comfort and durability."}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default Hero;
