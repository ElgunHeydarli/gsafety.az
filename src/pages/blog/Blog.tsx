import React from 'react'
import HeroBlog from './uitils/HeroBlog'
import '../../styles/page_style/blog.scss';
import BlogCard from './uitils/BlogCard';
import LatestNews from './uitils/LatestNews';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { usePaths } from '../../context/Paths';
import { LangType } from '../../ui/ProductCard';
import { useSeo } from '../../hooks/useSeo';

const Blog: React.FC = () => {
    const { lang } = useParams<{ lang: LangType }>();
    const newLang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();
    const redirectPathByLanguage = usePaths();

    React.useEffect(() => {
        redirectPathByLanguage(newLang, lang, 'blog');
    }, [lang, newLang, navigate]);

    const { HelmetCustom } = useSeo('blog');

    return (
        <div className='blog-page'>
            <HelmetCustom />
            <HeroBlog />
            <BlogCard />
            <LatestNews />
        </div>
    )
}

export default Blog