import React from 'react'
import useGetRequest from '../../../api/customRequest'
import { Loader } from '../../../ui/Loader';
import { BlogInterface } from '../../../api/types';
import moment from 'moment'
import { Link } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';

const BlogCard: React.FC = () => {

    const { innerData, dataLoading } = useGetRequest<BlogInterface[]>('blogs', 'blog_data_key');

    const lang = useRecoilValue(SelectedLanguageState);

    if (dataLoading) return <Loader />

    return (
        <section className='blog-card-wrapper'>
            <div className="blog-card">
                <div className="left">
                    <div className="top">
                        {innerData?.slice(0, 1)?.map((data: BlogInterface) => (
                            <Link
                                to={`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`}
                                key={data?.id}
                                className='blog-item'
                                style={{ backgroundImage: `url('${data?.image}')`, textDecoration: "none" }}
                            >
                                <img src="/rec.svg" alt="" className="rec" />
                                <div className="text">
                                    <p className="time">{moment(data?.created_at).format("DD.MM.YYYY")}</p>
                                    <h2>{data?.title}</h2>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="bottom">
                        {innerData?.slice(1, 3)?.map((data: BlogInterface) => (
                            <Link
                                to={`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`}
                                key={data?.id}
                                className='blog-item'
                                style={{ backgroundImage: `url('${data?.image}')`, textDecoration: "none" }}
                            >
                                <img src="/rec.svg" alt="" className="rec" />
                                <div className="text">
                                    <p className="time">{moment(data?.created_at).format("DD.MM.YYYY")}</p>
                                    <h2>{data?.title}</h2>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="right">
                    <div className="top">
                        {innerData?.slice(3, 4)?.map((data: BlogInterface) => (
                            <Link
                                to={`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`}
                                key={data?.id} className='blog-item'
                                style={{ backgroundImage: `url('${data?.image}')`, textDecoration: "none" }}
                            >
                                <img src="/rec.svg" alt="" className="rec" />
                                <div className="text">
                                    <p className="time">{moment(data?.created_at).format("DD.MM.YYYY")}</p>
                                    <h2>{data?.title}</h2>
                                </div>
                            </Link>
                        ))}
                    </div>
                    <div className="bottom">
                        {innerData?.slice(3, 4)?.map((data: BlogInterface) => (
                            <Link
                                to={`/blog/${lang}/${data?.slug[lang as keyof typeof data.slug]}`}
                                key={data?.id} className='blog-item'
                                style={{ backgroundImage: `url('${data?.image}')`, textDecoration: "none" }}
                            >
                                <img src="/rec.svg" alt="" className="rec" />
                                <div className="text">
                                    <p className="time">{moment(data?.created_at).format("DD.MM.YYYY")}</p>
                                    <h2>{data?.title}</h2>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BlogCard