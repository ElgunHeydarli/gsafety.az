import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "../../../ui/ProductCard";
import useGetRequest from "../../../api/customRequest";
import { ProductInterface } from "../../../api/types";
import { Autoplay } from "swiper/modules";

const RecommendedProducts: React.FC = () => {
  const { cachedData } = useGetRequest<{ products: ProductInterface[] }>(
    "products",
    "product_data_key",
    { enabled: true }
  );
  const data = cachedData?.products ?? [];

  return (
    <div className="rec-products">
      <h2 className="top-title">Recommended Products</h2>
      <Swiper
        breakpoints={{
          968: {
            slidesPerView: 4,
          },
          768: {
            slidesPerView: 3,
          },
          568: {
            slidesPerView: 2,
          },
          0: {
            slidesPerView: 1.2,
          }
        }}
        spaceBetween={20}
        modules={[Autoplay]}
        autoplay={{
          delay: 2000,
          pauseOnMouseEnter: true,
        }}
        speed={2000}
      >
        {data?.map((p: ProductInterface) => (
          <SwiperSlide key={p?.id}>
            <ProductCard productData={p} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default RecommendedProducts;
