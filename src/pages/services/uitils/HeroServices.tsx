import React from 'react'
import BreadCrumb from '../../../ui/BreadCrumb'
import Header from '../../../components/header/Header'
import useGetRequest from '../../../api/customRequest'
import { Loader } from '../../../ui/Loader'
import { ServiceHeroInterface } from '../../../api/types'
import { useTranslates } from '../../../hooks/useTranslations'

const HeroServices: React.FC = () => {

    const { translations } = useTranslates();

    const { innerData, dataLoading } = useGetRequest<ServiceHeroInterface[]>('service-heroes', 'services_hero_key');
    const hasData = innerData && innerData[0] ? innerData[0] : null;

    if (dataLoading) {
        return <Loader />
    }

    return (
        innerData ? (
            <div className='hero-services-wrapper' style={{ backgroundImage: `url(${hasData?.image})` }}>
                <div className="hero-services">
                    <Header classHeader />
                    <BreadCrumb pagename={translations['services']} />
                    <div className="text-container">
                        <h1 className='page-title-services'>{hasData?.title}</h1>
                    </div>
                </div>
            </div>
        ) : null
    )
}

export default HeroServices