import React from 'react'
import { useMatch } from 'react-router-dom';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Paths } from '../../../context/Paths';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';
import useGetRequest from '../../../api/customRequest';
import { PartnersInterface } from '../../../api/types';

const HeroPartner: React.FC = () => {
    const { innerData } = useGetRequest<PartnersInterface[]>('partners', 'partners_data_key');

    const lang = useRecoilValue(SelectedLanguageState);
    const isAbout = useMatch(Paths.about[lang as keyof typeof Paths.about]);

    const swiperRef = React.useRef<any>(null);

    const handlePrev = () => swiperRef?.current?.slidePrev();
    const handleNext = () => swiperRef?.current?.slideNext();

    return (
        <div className="carousel-bottom-partners-wrapper">
            <div className="carousel-bottom-partners">
                <div className="button-custom">
                    <button type='button' onClick={handlePrev}>
                        <img src="/prev.svg" alt="" />
                    </button>
                    <button type='button' onClick={handleNext}>
                        <img src="/next.svg" alt="" />
                    </button>
                </div>
                <Swiper
                    modules={[Autoplay]}
                    autoplay={{
                        delay: 2000,
                    }}
                    speed={2000}
                    ref={swiperRef}
                    onSwiper={(swiper) => swiperRef.current = swiper}
                    breakpoints={{
                        968: {
                            slidesPerView: 6.2,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 3.2,
                            spaceBetween: 16,
                        },
                        568: {
                            slidesPerView: 2.2,
                            spaceBetween: 12,
                        },
                        468: {
                            slidesPerView: 1.2,
                            spaceBetween: 12,
                        },
                    }}
                >
                    {innerData?.map((data: PartnersInterface) => (
                        <SwiperSlide style={{ backgroundColor: isAbout ? '#E8E8E8' : '' }} key={data?.id}>
                            <img src={data?.image} alt={data?.title} title={data?.title} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    )
}

export default HeroPartner