import React from 'react'
import '../styles/component_style/mobileheader.scss';
import Logo from '../components/topheader/uitils/Logo';
import { TfiLayoutGrid3Alt } from "react-icons/tfi";
import { AiOutlineClose } from "react-icons/ai";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { HeaderLinkType, useHeaderLink } from '../hooks/useHeaderLink';
import { Link } from 'react-router-dom';
import Language from '../components/header/uitils/Language';
import useGetRequest from '../api/customRequest';
import { ProductInterface } from '../api/types';
import { useTranslates } from '../hooks/useTranslations';
import { Loader } from '../ui/Loader';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../context/Atom';
interface Props{
    products:ProductInterface[]
}

const MobileHeader: React.FC = () => {

    const lang = useRecoilValue(SelectedLanguageState);

    const { translations } = useTranslates();

    const { innerData, dataLoading } = useGetRequest<Props>('products', 'productData_key_mobile');
    const [toggle, setToggle] = React.useState<boolean>(false);

    const { HeaderLink } = useHeaderLink();

    const [productMenu, setProductMenu] = React.useState<boolean>(false);

    React.useEffect(() => {
        setProductMenu(false);
    }, [toggle]);

    if (dataLoading) return <Loader />

    return (
        <header className='mobile-header'>
            <Logo />
            <h1>{translations['mobile_gsafety_title']}</h1>
            <TfiLayoutGrid3Alt className='list-icon' onClick={() => setToggle(true)} />

            <div className={`toggle-menu-wrap ${toggle ? 'active' : ''}`}>
                <div className={`toggle-menu ${toggle ? 'active' : ''}`}>
                    <div className="top" style={{ display: productMenu ? 'none' : '' }}>
                        <div className="lang">
                            <Language />
                        </div>
                        <div className="link-content">
                            <p>{translations['products']}</p>
                            <div className="get-products"
                                onClick={() => setProductMenu(true)}
                            >
                                <div className="left">
                                    <MdOutlineProductionQuantityLimits className='product-icon' />
                                    <h4>{translations['show_products']}</h4>
                                </div>
                                <FaAngleRight className='right' />
                            </div>
                        </div>
                        <div className="link-content">
                            <p>{translations['links']}</p>
                            <div className="link-grid">
                                {HeaderLink?.map((l: HeaderLinkType) => (
                                    <Link onClick={() => { setToggle(false) }} className='link-head' to={l?.to || ''} key={l?.id}>
                                        {l?.title}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className={`product-menu ${productMenu ? 'active' : ''}`}>
                        <div className="close-product-menu" onClick={() => setProductMenu(false)}>
                            <FaAngleLeft className='close-icon' />
                            <h4>{translations['products']}</h4>
                        </div>
                        <div className="menu-area">
                            {innerData?.products?.map((data: ProductInterface) => (
                                <Link onClick={() => {
                                    setToggle(false);
                                }}
                                    to={
                                        `/products/${lang}/${data?.slug ? data.slug[lang as keyof typeof data.slug] : ''}`
                                    }
                                    className='pro-link' key={data?.id}>
                                    {data?.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
                <div className={`close-menu ${toggle ? 'active' : ''}`} onClick={() => setToggle(false)}>
                    <AiOutlineClose className='list-icon' />
                    <p>{translations['close_menu']}</p>
                </div>
            </div>
        </header>
    )
}

export default MobileHeader