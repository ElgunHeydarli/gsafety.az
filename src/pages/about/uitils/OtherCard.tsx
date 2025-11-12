import React from 'react'
import useGetRequest from '../../../api/customRequest'
import { AboutTextSectionInterface } from '../../../api/types';

const OtherCard: React.FC = () => {

    const { innerData } = useGetRequest<AboutTextSectionInterface>('about-text-section', 'about_text_data_key');

    return (
        <section className='other-card-wrapper'>
            <div className="other-card">
                <div className='item-card'>
                    <h4>{innerData?.section_first?.title}</h4>
                    <p>{innerData?.section_first?.description}</p>
                </div>
                <div className='item-card'>
                    <h4>{innerData?.section_second?.title}</h4>
                    <p>{innerData?.section_second?.description}</p>
                </div>
                <div className='item-card'>
                    <h4>{innerData?.section_third?.title}</h4>
                    <p>{innerData?.section_third?.description}</p>
                </div>
            </div>
        </section>
    )
}

export default OtherCard