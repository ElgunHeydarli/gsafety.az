import React from 'react'
import '../../styles/page_style/services.scss';
import HeroServices from './uitils/HeroServices';
import ServicesCards from './uitils/ServicesCards';
import Banner from '../home/uitils/Banner';
import { useNavigate, useParams } from 'react-router-dom';
import { LangType } from '../../ui/ProductCard';
import { usePaths } from '../../context/Paths';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { useSeo } from '../../hooks/useSeo';

const ServicesPage: React.FC = () => {
  const { lang } = useParams<{ lang: LangType }>();
  const newLang = useRecoilValue(SelectedLanguageState);
  const navigate = useNavigate();
  const redirectPathByLanguage = usePaths();

  React.useEffect(() => {
    redirectPathByLanguage(newLang, lang, 'services');
  }, [lang, newLang, navigate])

  const { HelmetCustom } = useSeo('services');

  return (
    <div className='services-page'>
      <HelmetCustom />
      <HeroServices />
      <ServicesCards />
      <Banner />
    </div>
  )
}

export default ServicesPage