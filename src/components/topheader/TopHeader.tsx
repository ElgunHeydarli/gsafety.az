import React from 'react'
import '../../styles/component_style/topheader.scss';
import Logo from './uitils/Logo';
import Search from './uitils/Search';
import RightUitil from './uitils/RightUitil';

const TopHeader: React.FC = () => {
    return (
        <div className='top-header-wrapper'>
            <div className="top-header">
                <Logo />
                <Search />
                <RightUitil />
            </div>
        </div>
    )
}

export default TopHeader