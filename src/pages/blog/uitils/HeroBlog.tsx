import React from 'react'
import Header from '../../../components/header/Header'
import BreadCrumb from '../../../ui/BreadCrumb'
import useGetRequest from '../../../api/customRequest'
import { Loader } from '../../../ui/Loader'
import { HeroBlogInterface } from '../../../api/types'
import { useTranslates } from '../../../hooks/useTranslations'

const HeroBlog: React.FC = () => {

    const { translations } = useTranslates();

    const { innerData, dataLoading } = useGetRequest<HeroBlogInterface>('blog-banners', 'blog_hero_data_key');

    if (dataLoading) return <Loader />

    return (
        innerData ? (
            <div className='hero-blog-wrapper' style={{ backgroundImage: `url(${innerData?.image})` }}>
                <div className="hero-blog">
                    <Header classHeader />
                    <BreadCrumb pagename={translations['blog']} />
                    <div className="text-container">
                        <h1 className='page-title-blog'>{innerData?.title}</h1>
                    </div>
                </div>
            </div>
        ) : null
    )
}

export default HeroBlog