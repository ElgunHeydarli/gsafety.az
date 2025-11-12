import React from 'react'
import { useRecoilState } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';

interface LanguageType {
    id: number;
    title: string;
    value: string;
    flag: string;
}

const Languages: LanguageType[] = [
    {
        id: 1,
        flag: '/britishflag.svg',
        title: 'English ( UK )',
        value: 'en',
    },
    {
        id: 2,
        flag: '/flag-az-svgrepo-com.svg',
        title: 'Azərbaycan',
        value: 'az',
    },
    {
        id: 3,
        flag: '/flag-ru-svgrepo-com.svg',
        title: 'Russian',
        value: 'ru',
    },
]

const Language: React.FC = () => {
    const [selectedLanguage, setSelectedLanguage] = useRecoilState(SelectedLanguageState);
    const [dropdown, setDropdown] = React.useState<boolean>(false);

    const handleDropdown = () => {
        setDropdown((prevDropdown) => !prevDropdown);
    }

    const handleSelectLanguage = (lang: string) => {
        localStorage.setItem('lang', lang);
        setSelectedLanguage(lang);
    }

    React.useEffect(() => {
        const lsLang = localStorage.getItem('lang');
        if (lsLang) {
            setSelectedLanguage(lsLang);
        } else {
            setSelectedLanguage('en');
        }
    }, []);


    const buttonRef = React.useRef<HTMLDivElement | null>(null);
    const dropdownRef = React.useRef<HTMLDivElement | null>(null);

    const outsideClick = (e: MouseEvent) => {
        const hasBtn = buttonRef?.current && !buttonRef?.current?.contains(e.target as Node);
        const hasDropdown = dropdownRef?.current && !dropdownRef?.current?.contains(e.target as Node);
        if (hasBtn && hasDropdown) {
            setDropdown(false);
        }
    }

    React.useEffect(() => {
        document.addEventListener('mousedown', outsideClick);
        return () => document.removeEventListener('mousedown', outsideClick);
    }, []);

    const filterHeadLang = Languages?.find((lang: LanguageType) => lang?.value === selectedLanguage);

    return (
        <section className='language-select'>
            <div ref={buttonRef} className={`head ${dropdown ? 'active' : ''}`} onClick={handleDropdown}>
                <div className="flag-down">
                    <img className='down' src="/gridicons_dropdown.svg" alt="" />
                    <img src={filterHeadLang?.flag || "/britishflag.svg"} className="flag" />
                </div>
                <p>{filterHeadLang?.title || 'English ( UK )'}</p>
            </div>
            <div ref={dropdownRef} className={`dropdown-language ${dropdown ? 'active' : ''}`}>
                {Languages?.map((lang: LanguageType) => {
                    if (!lang?.title?.includes(filterHeadLang?.title || '')) {
                        return (
                            <li onClick={() => {
                                handleSelectLanguage(lang?.value?.toLowerCase());
                                setDropdown(false);
                            }} className='lang-item' key={lang?.id}>
                                <img src={lang?.flag} alt={`${lang?.id}-flag`} />
                                <p>{lang?.title}</p>
                            </li>
                        )
                    }
                })}
            </div>
        </section>
    )
}

export default Language