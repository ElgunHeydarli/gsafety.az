import React from 'react'
import Header from '../../../components/header/Header'
import BreadCrumb from '../../../ui/BreadCrumb'
import useGetRequest from '../../../api/customRequest'
import { ContactHeroInterface } from '../../../api/types'
import { Loader } from '../../../ui/Loader'

const HeroContact: React.FC = () => {

    const { innerData, dataLoading } = useGetRequest<ContactHeroInterface[]>('contact-heroes', 'contact-hero-key');
    const hasData = innerData && innerData[0] ? innerData[0] : null;

    if (dataLoading) return <Loader /> 

    return (
        hasData ? (
            <div className='hero-contact-wrapper' style={{ backgroundImage: `url(${hasData?.image})` }}>
                <div className="hero-contact">
                    <Header classHeader />
                    <BreadCrumb pagename='Contact us' />
                    <div className="text-container">
                        <h1 className='page-title-contact'>{hasData?.title}</h1>
                    </div>
                </div>
            </div>
        ) : null
    )
}

export default HeroContact