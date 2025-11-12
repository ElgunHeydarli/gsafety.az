import React from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { usePaths } from '../../context/Paths';
import { LangType } from '../../ui/ProductCard';
import '../../styles/page_style/favorites.scss';
import HeroFavorites from './uitils/HeroFavorites';
import Container from './uitils/Container';
import { useSeo } from '../../hooks/useSeo';

const Favorites: React.FC = () => {

    const { lang } = useParams<{ lang: LangType }>();
    const newLang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();
    const redirectPathByLanguage = usePaths();

    React.useEffect(() => {
        redirectPathByLanguage(newLang, lang, 'favorites');
    }, [lang, newLang, navigate]);

    const { HelmetCustom } = useSeo('favorites');

    return (
        <div className='fav-page'>
            <HelmetCustom />
            <HeroFavorites />
            <Container />
        </div>
    )
}

export default Favorites