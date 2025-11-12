import React from 'react'
import "../../../styles/page_style/blog.scss"
import { useNavigate, useParams } from 'react-router-dom'
import useGetRequest from '../../../api/customRequest'
import { Loader } from '../../../ui/Loader'
import { BlogInterface } from '../../../api/types'
import { useRecoilValue } from 'recoil'
import { SelectedLanguageState } from '../../../context/Atom'
import Header from '../../../components/header/Header'
import BreadCrumb from '../../../ui/BreadCrumb'
import DOMPurify from "dompurify"
import { LangType } from '../../../ui/ProductCard'
import { useTranslates } from '../../../hooks/useTranslations'
import { Helmet } from 'react-helmet-async'

const BlogInner: React.FC = () => {
    const { translations } = useTranslates();
    const DefaultBlog: BlogInterface = {
        id: 0,
        title: "",
        slug: {
            az: "",
            en: "",
            ru: "",
        },
        created_at: "",
        description: "",
        image: "",
        short_description: "",
    }

    const { innerData, dataLoading } = useGetRequest<BlogInterface[]>('blogs', 'blog_data_key');
    const { slug, lang } = useParams<{ slug: string; lang: LangType }>();
    const newLang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();

    const finded: BlogInterface | undefined = innerData && innerData?.length > 0 ? innerData?.find(
        ((item: { slug: { az: string; en: string; ru: string } }) => item?.slug && item?.slug[lang as keyof typeof item.slug] === slug)
    ) : DefaultBlog;

    React.useEffect(() => {
        if (finded && finded.slug) {
            navigate(`/blog/${newLang}/${finded?.slug[newLang as keyof typeof finded.slug]}`, { replace: true })
        }
    }, [navigate, newLang, finded]);

    if (dataLoading) return <Loader />

    return (
        <div className='inner-blog-page'>
            {finded && (
                <Helmet>
                    <title>{finded?.title || ""}</title>
                    <meta name="title" content={finded?.title || ""} />
                    <meta name="description" content={finded?.description || ""} />
                </Helmet>
            )}
            <div className='hero-inner-blog-wrapper' style={{ backgroundImage: `url(${finded?.image})` }}>
                <div className="hero-inner-blog">
                    <Header classHeader />
                    <BreadCrumb pagename={translations['blog']} />
                    <div className="text-container">
                        <h1 className='page-title-blog'>{finded?.title}</h1>
                        <p>{finded?.short_description}</p>
                    </div>
                </div>
            </div>
            <div className="container-wrapper">
                <div className='description-item' dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(finded?.description || "") }} />
            </div>
        </div>
    )
}

export default BlogInner