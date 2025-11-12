import React from 'react'
import Header from '../../../components/header/Header'
import BreadCrumb from '../../../ui/BreadCrumb'
import useGetRequest from '../../../api/customRequest'
import { HeroProducts } from '../../../api/types'
import { Loader } from '../../../ui/Loader'

const HeroProduct: React.FC = () => {

    const { innerData, dataLoading } = useGetRequest<HeroProducts>('product-banner', 'product_hero_key');
    const hasData: HeroProducts = innerData && Object.values(innerData)?.length > 0 ? innerData : {
        id: 0,
        image: "",
        title: "",
    };

    if (dataLoading) {
        return <Loader />
    }

    return (
        <div className='hero-product-wrapper' style={{ backgroundImage: `url(${hasData?.image || ""})` }}>
            <div className="hero-product">
                <Header classHeader />
                <BreadCrumb pagename='Products' />
                <div className="text-container">
                    <h1 className='page-title-product'>{hasData?.title || ""}</h1>
                </div>
            </div>
        </div>
    )
}

export default HeroProduct