import React from 'react'
import { WhoMattersInterface } from '../../../api/types';
import useGetRequest from '../../../api/customRequest';
import DOMPurify from "dompurify"

const ProtectWhatMatters: React.FC = () => {

    const { innerData } = useGetRequest<WhoMattersInterface>('about-center-cart', 'who_matters_data_key');
    const hasImage = innerData && innerData?.image && innerData?.image?.length > 0 ? innerData?.image : "";


    return (
        <section className='p-w-m-wrapper'>
            {innerData ? (
                <div className="pwm">
                    <div className="right-content">
                        <div className="top-text">
                            <h2>{innerData?.title}</h2>
                        </div>
                        <div className='desc' dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(innerData?.description || '') }} />
                    </div>
                    <div className="left-image">
                        <img src={hasImage ? innerData?.image : "/ban2.png"} alt={innerData?.title} />
                    </div>
                </div>
            ) : null}
        </section>
    )
}

export default ProtectWhatMatters