import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ServicesHero from './ServicesHero';
import { ServicesInterfaceFeature } from '../../api/types';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import useGetRequest from '../../api/customRequest';
import "../../styles/page_style/services.scss";
import { LangType } from '../../ui/ProductCard';
import { Loader } from '../../ui/Loader';

const InnerService: React.FC = () => {
    const { slug, lang } = useParams<{ slug: string; lang: LangType }>();
    const { innerData, dataLoading } = useGetRequest<{ services: ServicesInterfaceFeature[] }>('services', 'services_data_key_service');
    const newLang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();
    const data = innerData?.services || [];

    const finded: ServicesInterfaceFeature | undefined = data?.find(
        ((item: { slug: { az: string; en: string; ru: string } }) => item?.slug && item?.slug[lang as keyof typeof item.slug] === slug)
    );

    React.useEffect(() => {
        if (finded && finded.slug) {
            navigate(`/service/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true })
        }
    }, [navigate, newLang, finded]);

    if (dataLoading) return <Loader />


    return (
        <div className='inner-service'>
            <ServicesHero finded={finded ? finded : null} />
            <div className="description-inner-service">
                <img src={finded?.image2 ?? finded?.image1} />
                <div className='desc-in' dangerouslySetInnerHTML={{ __html: finded?.description ?? "" }} />
            </div>
        </div>
    )
}

export default InnerService;