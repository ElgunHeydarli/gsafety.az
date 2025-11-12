import React from 'react'
import { Link } from 'react-router-dom'
import Search from '../components/topheader/uitils/Search'
import { FaRegHeart } from 'react-icons/fa6'
import { IoBasket } from 'react-icons/io5'
import { LuLogIn } from 'react-icons/lu'
import { Paths } from '../context/Paths'
import { useRecoilValue } from 'recoil'
import { SelectedLanguageState } from '../context/Atom'
import { useTranslates } from '../hooks/useTranslations'

const MobileTopHeader: React.FC = () => {

    const lang = useRecoilValue(SelectedLanguageState);

    const { translations } = useTranslates();

    return (
        <div className='mobile-top-header'>
            <div className="buttons">
                <Link to={Paths.favorites[lang as keyof typeof Paths.favorites]} className='get-fav-btn'>
                    <FaRegHeart className='fav-icon' />
                </Link>
                <Link to={Paths.cart[lang as keyof typeof Paths.cart]} className='get-basket-btn'>
                    <IoBasket className='basket-icon' />
                </Link>
                <Link to='/sign-in' className='sign-in-btn'>
                    <LuLogIn className='sign-icon' />
                    <p>{translations['sign_in']}</p>
                </Link>
            </div>
            <Search />
        </div>
    )
}

export default MobileTopHeader