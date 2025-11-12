import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent'
import useGetRequest from '../../../api/customRequest'
import { BannerInterface } from '../../../api/types';

const Banner: React.FC = () => {
    const { innerData } = useGetRequest<BannerInterface>('home-follows', 'home_follows_data_key');

    return (
        innerData ? (
            <section className='banner-wrapper' style={{ backgroundImage: `url(${innerData?.image})` }}>
                <div className="banner">
                    <ButtonComponent title={innerData?.title}
                        styles={{
                            textTransform: 'uppercase',
                            backgroundColor: '#FFFFFF',
                            color: '#1C1C1C'
                        }}
                    />
                    <h2 className='logo-text'>{innerData?.name}</h2>
                </div>
            </section>
        ) : null
    )
}

export default Banner