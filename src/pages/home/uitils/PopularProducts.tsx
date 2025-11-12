import React from 'react';
import ButtonComponent from '../../../ui/ButtonComponent';
import ProductCard from '../../../ui/ProductCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import useGetRequest from '../../../api/customRequest';
import { ProductInterface } from '../../../api/types';
import { Loader } from '../../../ui/Loader';
import { useTranslates } from '../../../hooks/useTranslations';
import { Paths } from '../../../context/Paths';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';

const PopularProducts: React.FC = () => {
  const { translations } = useTranslates();
  const lang = useRecoilValue(SelectedLanguageState);

  const { innerData, dataLoading, dataError } = useGetRequest<{
    products: ProductInterface[];
  }>('popular-products', 'popular_products_key');
  const data = innerData?.products ?? [];

  const swiperRef = React.useRef<any>(null);

  const slideNext = () => swiperRef?.current?.slideNext();
  const slidePrev = () => swiperRef?.current?.slidePrev();

  if (dataLoading) return <Loader />;
  if (dataError) return <p>Error fetching</p>;
  return (
    <section className="popular-products-wrapper">
      <div className="popular-products">
        <div className="top-title">
          <div className="left">
            <img src="/background.svg" alt="" className="back" />
            <h2>{translations['popular_products']}</h2>
          </div>
          <ButtonComponent
            title={translations['discover_all_products']}
            href={Paths.products[lang as keyof typeof Paths.products]}
          />
        </div>
        <div className="carousel-products">
          <div className="top-carousel">
            <Swiper
              modules={[Autoplay]}
              autoplay={{
                delay: 3000,
              }}
              speed={4000}
              ref={swiperRef}
              onSwiper={swiper => (swiperRef.current = swiper)}
              breakpoints={{
                968: {
                  slidesPerView: 4,
                  spaceBetween: 20,
                },
                768: {
                  slidesPerView: 3,
                  spaceBetween: 18,
                },
                568: {
                  slidesPerView: 2,
                  spaceBetween: 16,
                },
                468: {
                  slidesPerView: 1,
                  spaceBetween: 12,
                },
              }}
            >
              {data?.map((data: ProductInterface) => (
                <SwiperSlide key={data?.id}>
                  <ProductCard productData={data} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <div className="custom-swiper-buttons">
            <button type="button" onClick={slidePrev}>
              <img src="/previous.svg" alt="" />
            </button>
            <button type="button" onClick={slideNext}>
              <img src="/nexting.svg" alt="" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
