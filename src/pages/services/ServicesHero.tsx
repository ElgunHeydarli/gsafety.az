import React from 'react'
import { Loader } from '../../ui/Loader';
import Header from '../../components/header/Header';
import BreadCrumb from '../../ui/BreadCrumb';
import { ServicesInterfaceFeature } from '../../api/types';

interface Props {
    finded: ServicesInterfaceFeature | null;
}

const ServicesHero: React.FC<Props> = ({ finded }) => {

    if (!finded) return <Loader />
    return (
        finded ? (
            <div className='hero-services-wrapper' style={{ backgroundImage: `url(${finded?.image1 || finded?.image2 || ""})` }}>
                <div className="hero-services">
                    <Header classHeader />
                    <BreadCrumb pagename={finded?.title ?? ""} />
                    <div className="text-container">
                        <h1 className='page-title-services'>{finded?.title}</h1>
                    </div>
                </div>
            </div>
        )
            : null
    )
}

export default ServicesHero