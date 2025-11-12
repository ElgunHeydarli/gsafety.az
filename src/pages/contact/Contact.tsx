import React from 'react'
import '../../styles/page_style/contact.scss'
import HeroContact from './uitils/HeroContact'
import FormContact from './uitils/FormContact'
import Map from './uitils/Map'
import { useParams, useNavigate } from 'react-router-dom'
import { useRecoilValue } from 'recoil'
import { SelectedLanguageState } from '../../context/Atom'
import { usePaths } from '../../context/Paths'
import { LangType } from '../../ui/ProductCard'
import { useSeo } from '../../hooks/useSeo'

const Contact: React.FC = () => {

    const { lang } = useParams<{ lang: LangType }>();
    const newLang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();
    const redirectPathByLanguage = usePaths();

    React.useEffect(() => {
        redirectPathByLanguage(newLang, lang, 'contact');
    }, [lang, newLang, navigate]);

    const { HelmetCustom } = useSeo('contact');

    return (
        <div className='contact-page'>
            <HelmetCustom />
            <HeroContact />
            <FormContact />
            <Map />
        </div>
    )
}

export default Contact