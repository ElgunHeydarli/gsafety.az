import React from 'react'
import ServicesCard from '../../../ui/ServicesCard'
import useGetRequest from '../../../api/customRequest'
import { ServicesInterfaceFeature } from '../../../api/types';
import { Loader } from '../../../ui/Loader';

const ServicesCards: React.FC = () => {
    const { innerData, dataLoading } = useGetRequest<{ services: ServicesInterfaceFeature[] }>('services', 'services_data_new_feature_key');
    const data = innerData?.services ?? [];

    if (dataLoading) return <Loader />
    return (
        <div className='services-cards-wrapper'>
            <div className="services-cards">
                {data?.map((data: ServicesInterfaceFeature) => (
                    <ServicesCard data={data} key={data?.id} />
                ))}
            </div>
        </div>
    )
}

export default ServicesCards