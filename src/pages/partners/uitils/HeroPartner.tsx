import React from 'react'
import Header from '../../../components/header/Header'
import BreadCrumb from '../../../ui/BreadCrumb'
import useGetRequest from '../../../api/customRequest'
import { HeroPartnersInterface } from '../../../api/types'
import { Loader } from '../../../ui/Loader'
import { useTranslates } from '../../../hooks/useTranslations'

const HeroPartner: React.FC = () => {

    const { translations } = useTranslates();
 
    const { innerData, dataLoading } = useGetRequest<HeroPartnersInterface[]>('partner-banners', 'partner_hero_data_key');
    const hasData = innerData && innerData ? innerData[0] : null;

    if (dataLoading) return <Loader />

    return (
        hasData ? (
            <div className='hero-partners-wrapper' style={{ backgroundImage: `url(${hasData?.image})` }}>
                <div className="hero-partners">
                    <Header classHeader />
                    <BreadCrumb pagename={translations['partners']} />
                    <div className="text-container">
                        <h1 className='page-title-partners'>{hasData?.title}</h1>
                    </div>
                </div>
            </div>
        )
            : null
    )
}

export default HeroPartner