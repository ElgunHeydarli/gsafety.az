import React from 'react'
import Header from '../../../components/header/Header'
import BreadCrumb from '../../../ui/BreadCrumb'

const HeroFavorites: React.FC = () => {
    return (
        <div className='hero-fav-wrapper' style={{ backgroundImage: "url('/favimg.jpeg')" }}>
            <div className="hero-fav">
                <Header classHeader />
                <BreadCrumb pagename="Favorites" />
                <div className="text-container">
                    <h1 className='page-title-fav'>Favorites</h1>
                </div>
            </div>
        </div>
    )
}

export default HeroFavorites