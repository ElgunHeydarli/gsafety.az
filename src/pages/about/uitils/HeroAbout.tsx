import React from 'react'
import Header from '../../../components/header/Header'
import { Link } from 'react-router-dom'
import BreadCrumb from '../../../ui/BreadCrumb'
import useGetRequest from '../../../api/customRequest'
import { Loader } from '../../../ui/Loader'
import { HeroAboutInterface } from '../../../api/types'
import { useTranslates } from '../../../hooks/useTranslations'

const HeroAbout: React.FC = () => {

    const { translations } = useTranslates();

    const { innerData, dataLoading } = useGetRequest<HeroAboutInterface>('about', 'about_data_key');
    const hasIcon = innerData && innerData?.icon && innerData?.icon?.length > 0;
 
    if (dataLoading) {
        return <Loader />
    }

    return (
        <div className='hero-about-wrapper' style={{ backgroundImage: `url(${innerData?.image})` }}>
            <div className="hero-about">
                <Header classHeader />
                <BreadCrumb pagename={translations['about']} />
                <div className="text-container">
                    <h1>{innerData?.title}</h1>
                    <p style={{ color: 'white' }}>{innerData?.description}</p>
                    <Link to='/' className='logo-about'>
                        <img src={hasIcon ? innerData?.icon : '/logoabout.svg'} alt={innerData?.title?.toString()} />
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default HeroAbout