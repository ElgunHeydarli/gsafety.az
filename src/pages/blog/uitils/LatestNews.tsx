import React from 'react'
import ButtonComponent from '../../../ui/ButtonComponent'
import useGetRequest from '../../../api/customRequest';
import { BlogInterface } from '../../../api/types';
import moment from 'moment';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';
import { useNavigate } from 'react-router-dom';
import { useTranslates } from '../../../hooks/useTranslations';

const LatestNews: React.FC = () => {

    const { translations } = useTranslates();

    const { cachedData } = useGetRequest<BlogInterface[]>('blogs', 'blog_data_key');

    const lang = useRecoilValue(SelectedLanguageState);
    const navigate = useNavigate();

    return (
        <div className='latest-news-wrapper'>
            <div className="latest-news">
                <h2>{translations['latest_news']}</h2>
                <div className="blog-latest">
                    <div className="left">
                        {cachedData?.slice(4, 5)?.map((data: BlogInterface) => (
                            <article
                                onClick={() => {
                                    navigate(`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`);
                                }}
                                key={data?.id} className="left-main">
                                <div className="image">
                                    <img src={data?.image} alt="" />
                                </div>
                                <div className="description-blog">
                                    <div className="top-text">
                                        <p className="time">{moment(data?.created_at).format("DD.MM.YYYY")}</p>
                                        <h2>{data?.title}</h2>
                                    </div>
                                    <p className="description">{data?.short_description}</p>
                                </div>
                                <ButtonComponent
                                    isButton
                                    onClickFunction={() => navigate(`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`)}
                                    title={translations['read_more']}
                                    styles={{ minWidth: '325px' }}
                                />
                            </article>
                        ))}
                    </div>
                    <div className="right">
                        {cachedData?.map((data: BlogInterface) => (
                            <article
                                onClick={() => {
                                    navigate(`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`);
                                }}
                                key={data?.id} className="right-main">
                                <div className="image">
                                    <img src={data?.image} alt="" />
                                </div>
                                <div className="description-blog">
                                    <div className="top-text">
                                        <p className="time">{moment(data?.created_at).format("DD.MM.YYYY")}</p>
                                        <h2>{data?.title}</h2>
                                    </div>
                                    <p className="description">{data?.short_description}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LatestNews