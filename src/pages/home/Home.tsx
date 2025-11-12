import React from 'react'
import Hero from './uitils/Hero'
import '../../styles/page_style/home.scss';
import HeroPartner from './uitils/HeroPartner';
import PopularProducts from './uitils/PopularProducts';
import Banner from './uitils/Banner';
import Services from './uitils/Services';
import Solutions from './uitils/Solutions';
import Snippets from './uitils/Snippets';
import { useNavigate, useParams } from 'react-router-dom';
import { LangType } from '../../ui/ProductCard';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { usePaths } from '../../context/Paths';

const Home: React.FC = () => {

  const newLang = useRecoilValue(SelectedLanguageState);
  const navigate = useNavigate();
  const { lang } = useParams<{ lang: LangType }>();
  const redirectPathByLanguage = usePaths();

  React.useEffect(() => {
    redirectPathByLanguage(newLang, lang, 'homepage');
  }, [navigate, lang, newLang]);

  return (
    <div className='home'>
      <Hero />
      <HeroPartner />
      <PopularProducts />
      <Banner />
      <Services />
      <Solutions />
      <Snippets />
    </div>
  )
}

export default Home