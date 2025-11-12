import React from 'react'
import '../../styles/page_style/partners.scss';
import HeroPartner from './uitils/HeroPartner';
import ProtectWhatMatters from '../about/uitils/ProtectWhatMatters';
import PartnersLogos from './uitils/PartnersLogos';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { usePaths } from '../../context/Paths';
import { LangType } from '../../ui/ProductCard';
import { useSeo } from '../../hooks/useSeo';

const PartnerPage: React.FC = () => {

  const { lang } = useParams<{ lang: LangType }>();
  const newLang = useRecoilValue(SelectedLanguageState);
  const navigate = useNavigate();
  const redirectPathByLanguage = usePaths();

  React.useEffect(() => {
    redirectPathByLanguage(newLang, lang, 'partners');
  }, [lang, newLang, navigate]);

  const { HelmetCustom } = useSeo('partners');

  return (
    <div className='partners-page'>
      <HelmetCustom />
      <HeroPartner />
      <ProtectWhatMatters />
      <PartnersLogos />
    </div>
  )
}

export default PartnerPage