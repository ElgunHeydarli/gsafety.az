import React from 'react'
import { HistoricalInterface } from '../../../api/types';
import useGetRequest from '../../../api/customRequest';

const Historical: React.FC = () => {

    const { innerData } = useGetRequest<HistoricalInterface>('about-cart-section', 'historical_data_key');
    const hasImage = innerData && innerData?.image && innerData?.image?.length > 0 ? innerData?.image : "";

    return (
        <section className='historical-wrapper'>
            {innerData ? (
                <div className="historical">
                    <div className="left-image">
                        <img src={hasImage ? innerData?.image : '/ban.png'} alt="" />
                    </div>
                    <div className="right-content">
                        <div className="top-text">
                            <p className='spec'>{innerData?.name}</p>
                            <h2>{innerData?.title}</h2>
                        </div>
                        <p className='desc'>{innerData?.description}</p>
                    </div>
                </div>
            ) : null}
        </section>
    )
}

export default Historical