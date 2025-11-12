import React from 'react'
import HeroAbout from './uitils/HeroAbout'
import '../../styles/page_style/about.scss';
import Historical from './uitils/Historical';
import HeroPartner from '../home/uitils/HeroPartner';
import ProtectWhatMatters from './uitils/ProtectWhatMatters';
import OtherCard from './uitils/OtherCard';
import Snippets from '../home/uitils/Snippets';
import { usePaths } from '../../context/Paths';
import { LangType } from '../../ui/ProductCard';
import { useNavigate, useParams } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { useSeo } from '../../hooks/useSeo';

const About: React.FC = () => {

    const newLang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();
    const { lang } = useParams<{ lang: LangType }>();
    const redirectPathByLanguage = usePaths();

    React.useEffect(() => {
        redirectPathByLanguage(newLang, lang, 'about');
    }, [newLang, navigate, lang]);

    const { HelmetCustom } = useSeo('about');

    return (
        <div className="about-page">
            <HelmetCustom />
            <HeroAbout />
            <Historical />
            <HeroPartner />
            <ProtectWhatMatters />
            <OtherCard />
            <Snippets />
        </div>
    )
}

export default About