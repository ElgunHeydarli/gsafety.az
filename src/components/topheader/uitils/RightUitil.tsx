import React from 'react';
import { FaRegHeart, FaRegUserCircle } from 'react-icons/fa';
import { IoBasket } from 'react-icons/io5';
import { LuLogIn } from 'react-icons/lu';
import { Link } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';
import { Paths } from '../../../context/Paths';
import { useAuth } from '../../../hooks/useAuth';
import { useTranslates } from '../../../hooks/useTranslations';

const RightUitil: React.FC = () => {
  const lang = useRecoilValue(SelectedLanguageState);
  const { isAuth, user } = useAuth();
  const { translations } = useTranslates();

  return (
    <div className="right-uitils">
      <Link
        to={Paths.favorites[lang as keyof typeof Paths.favorites]}
        className="get-fav-btn"
      >
        <FaRegHeart className="fav-icon" />
      </Link>
      <Link to={Paths.cart[lang as keyof typeof Paths.cart]} className="get-basket-btn">
        <IoBasket className="basket-icon" />
      </Link>
      {isAuth ? (
        <Link
          title="Go to profile"
          to="/dashboard/personal-information"
          className="sign-in-btn"
        >
          <FaRegUserCircle className="sign-icon" />
          <p>{user?.name || ''}</p>
        </Link>
      ) : (
        <Link to="/sign-in" className="sign-in-btn">
          <LuLogIn className="sign-icon" />
          <p>{translations['sign_in']}</p>
        </Link>
      )}
    </div>
  );
};

export default RightUitil;
