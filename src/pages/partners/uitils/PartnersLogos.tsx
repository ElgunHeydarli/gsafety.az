import React from 'react'
import { PartnersInterface } from '../../../api/types';
import useGetRequest from '../../../api/customRequest';

const PartnersLogos: React.FC = () => {
    const { cachedData } = useGetRequest<PartnersInterface[]>('partners', 'partners_data_key');
    return (
        <div className='partner-logos-wrapper'>
            <div className="partner-logos">
                {cachedData?.map((data: PartnersInterface) => (
                    <div key={data?.id} className='item-logo'>
                        <img src={data?.image} alt={data?.title} />
                    </div>
                ))}
            </div>
        </div>
    )
}

export default PartnersLogos