import React from 'react'
import { FaRegHeart } from "react-icons/fa6";
import NewTrack from './NewTrack';
import { useNavigate } from 'react-router-dom';
import { atom, useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../context/Atom';
import { FaHeart } from "react-icons/fa6";
import { ProductInterface, ServicesCategoriesInterface } from '../api/types';
import { BasketItem, useProductFunctions } from '../hooks/useProductFunctions';
import { MdShoppingBasket } from "react-icons/md";
import { IoMdBasket } from "react-icons/io";
import { useTranslates } from '../hooks/useTranslations';

export const NoneSelectModalState = atom<number | null>({
    key: "NoneSelectModal_key",
    default: null,
});

export const ClickedProductIdState = atom<number | null>({
    key: "ClickedProductIdState_key",
    default: null,
});

export type LangType = "az" | "en" | "ru";

export interface SlugType {
    az: string;
    en: string;
    ru: string;
}

interface Props {
    productData: ProductInterface;
    isFavorite?: boolean;
}

const ProductCard: React.FC<Props> = ({ productData }) => {
    const {
        handleFavoriteToggle,
        handleBasketToggle,
        isFavorite,
        setSelectedColor,
        setSelectedSize,
        isBasket,
        selectedColor,
        selectedSize,
    } = useProductFunctions(productData?.id);

    const navigate = useNavigate();

    const { translations } = useTranslates();

    const lang = useRecoilValue(SelectedLanguageState);

    const [hover, setHover] = React.useState<number | null>(null);

    const handleHover = (id: number | null) => {
        setHover(id);
    }

    const handleLeave = () => {
        setHover(null);
    }

    // if none select a size and color open mini modal
    const openModal = useRecoilValue(NoneSelectModalState);

    React.useEffect(() => {
        const updatedData = () => {
            const baskets: BasketItem[] = JSON.parse(localStorage.getItem('basketProducts') || '[]');
            const match = baskets.find((item) => { return item.productId === productData.id });
            setSelectedColor(match?.color || "");
            setSelectedSize(match?.size || "");
        }

        updatedData();
        window.addEventListener('storage', updatedData);
        return () => window.removeEventListener('storage', updatedData);
    }, [selectedColor, selectedSize, isBasket, openModal]);

    return (
        <article className='product-card'
            onClick={() => navigate(`/products/${lang}/${productData?.slug ? productData.slug[lang as LangType] : ''}`)}
            onMouseEnter={() => handleHover(productData?.id)} onMouseLeave={handleLeave}
        >
            <div className="top-image-area" onClick={() => navigate('/')}>
                {isBasket ? (
                    <MdShoppingBasket
                        className='basket'
                        fill='#ec6724'
                        onClick={(e) => {
                            e.stopPropagation();
                            handleBasketToggle(e);
                        }}
                    />
                ) : (
                    <IoMdBasket
                        className='basket'
                        onClick={(e) => {
                            e.stopPropagation();
                            handleBasketToggle();
                        }}
                    />
                )}
                {isFavorite ? (
                    <FaHeart
                        onClick={(e) => {
                            e.stopPropagation();
                            handleFavoriteToggle(e);
                        }}
                        title={translations['mehsul_sevimlilerdedir']}
                        className='fill-heart'
                    />
                ) : (
                    <FaRegHeart
                        title={translations['sevimlilere_elave_et']}
                        className="add-fav-icon"
                        onClick={(e) => {
                            e.stopPropagation();
                            handleFavoriteToggle(e);
                        }}
                    />

                )}
                <img
                    src={
                        hover === productData?.id &&
                            productData?.images[1]?.image?.length > 0 ?
                            productData?.images[1]?.image :
                            productData?.images[0]?.image && productData?.images[0]?.image
                    } alt=""
                />
            </div>
            <div className="product-description-area" onClick={() => navigate('/')}>
                <NewTrack title={translations['new_title']} />
                <h3>{productData?.categories?.map((c: ServicesCategoriesInterface) => c?.name?.split(" ")?.join(" , ") || "") || ""}</h3>
                <h2>{productData?.name}</h2>
            </div>
        </article>
    )
}

export default ProductCard