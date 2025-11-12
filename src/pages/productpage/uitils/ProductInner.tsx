import React from "react";
import Header from "../../../components/header/Header";
import BreadCrumb from "../../../ui/BreadCrumb";
import { useNavigate, useParams } from "react-router-dom";
import { LangType } from "../../../ui/ProductCard";
import { useRecoilValue } from "recoil";
import { SelectedLanguageState } from "../../../context/Atom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import RecommendedProducts from "./RecommendedProducts";
import useGetRequest from "../../../api/customRequest";
import {
  ProductImages,
  ProductInterface,
  ProductProperties,
} from "../../../api/types";
import {
  BasketItem,
  useProductFunctions,
} from "../../../hooks/useProductFunctions";
import { Helmet } from "react-helmet-async";
import { useTranslates } from "../../../hooks/useTranslations";
import CorporateRetail, {
  SelectedCheckbox as SelectedCustomerTypeState,
} from "../../../ui/CorporateRetail";
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import ImageMagnifier from "../ImageMagnifier";
// import InfoModal from "./InfoModal";

type VariantObj = { id: number | string; title: string };

const ProductInner: React.FC = () => {
  // const [infoModal, setInfoModal] = useState<Boolean>(false);
  const { translations } = useTranslates();

  const { cachedData } = useGetRequest<{ products: ProductInterface[] }>(
    "products",
    "product_data_key"
  );
  const data = cachedData?.products ?? [];

  const navigate = useNavigate();
  const newLang = useRecoilValue(SelectedLanguageState);
  const { slug, lang } = useParams<{ slug: string; lang: LangType }>();

  const findedProduct = data?.find(
    (item: { slug?: { az: string; en: string; ru: string } }) =>
      item?.slug && item?.slug[lang as keyof typeof item.slug] === slug
  );

  React.useEffect(() => {
    if (findedProduct && findedProduct.slug) {
      navigate(
        `/products/${newLang}/${
          findedProduct?.slug[newLang as keyof typeof findedProduct.slug]
        }`,
        { replace: true }
      );
    }
  }, [navigate, newLang, findedProduct]);

  const {
    handleBasketToggle,
    isFavorite,
    handleFavoriteToggle,
    setSelectedColor,
    setSelectedSize,
    selectedColor,
    selectedSize,
    isBasket,
  } = useProductFunctions(findedProduct?.id || 0);

  // Swiper kontrol
  const swiperRef = React.useRef<any>(null);
  const handlePrev = () => swiperRef?.current?.slidePrev();
  const handleNext = () => swiperRef?.current?.slideNext();

  const [selectedImage, setSelectedImage] = React.useState<number>(
    findedProduct?.images?.[0]?.id || 0
  );
  const [selectedIndex, setSelectedIndex] = React.useState<number>(0);

  const handleMiniImageClick = (mini: ProductImages, index: number) => {
    setSelectedImage(mini?.id);
    setSelectedIndex(index);
    swiperRef.current?.slideTo(index);
  };

  // LocalStorage seçimlerini sadece ilk yüklemede / ürün değişiminde (ve isBasket değişince) geri yükle
  React.useEffect(() => {
    const readFromStorage = () => {
      try {
        const baskets: BasketItem[] = JSON.parse(
          localStorage.getItem("basketProducts") || "[]"
        );
        const match = baskets.find(
          (item) => item.productId === findedProduct?.id
        );
        if (match) {
          if (match.color) setSelectedColor(match.color);
          if (match.size) setSelectedSize(match.size);
        }
      } catch {}
    };

    readFromStorage();

    const onStorage = (e: StorageEvent) => {
      if (e.key === "basketProducts") {
        try {
          const baskets: BasketItem[] = JSON.parse(e.newValue || "[]");
          const match = baskets.find(
            (item) => item.productId === findedProduct?.id
          );
          if (match) {
            if (match.color) setSelectedColor(match.color);
            if (match.size) setSelectedSize(match.size);
          }
        } catch {}
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [findedProduct?.id, isBasket, setSelectedColor, setSelectedSize]);

  // Fancybox
  React.useEffect(() => {
    // @ts-expect-error bind
    Fancybox.bind('[data-fancybox="product-gallery"]', {
      Thumbs: { autoStart: true },
      Toolbar: {
        display: ["zoom", "slideshow", "fullscreen", "thumbs", "close"],
      },
      dragToClose: false,
    });
    return () => {
      Fancybox.destroy();
    };
  }, [findedProduct?.id]);

  // sizes/colors object dizileri
  const sizes: VariantObj[] = Array.isArray((findedProduct as any)?.sizes)
    ? ((findedProduct as any).sizes as VariantObj[])
    : [];
  const colors: VariantObj[] = Array.isArray((findedProduct as any)?.colors)
    ? ((findedProduct as any).colors as VariantObj[])
    : [];

  const requiresSize = sizes.length > 0;
  const requiresColor = colors.length > 0;

  const selectedCustomerType = useRecoilValue(SelectedCustomerTypeState);
  const requiresCustomerType = true;

  const disableAddToCart = requiresCustomerType && !selectedCustomerType;

  const addToCartTitle = disableAddToCart
    ? translations["musteri_tipini_secin"] || "Lütfen Corporate/Retail seçin"
    : undefined;

  return (
    <div className="product-inner-wrapper">
      {findedProduct && (
        <Helmet>
          <title>{findedProduct?.name || ""}</title>
          <meta name="title" content={findedProduct?.name || ""} />
          <meta name="description" content={findedProduct?.description || ""} />
        </Helmet>
      )}

      <Header />
      <BreadCrumb colorChange pagename={findedProduct?.name} />

      <div className="product-inner">
        <div className="top-container">
          {/* Sol: galeri */}
          <div className="left-carousel">
            <div className="carousel-mini-images">
              {findedProduct?.images?.map(
                (mini: ProductImages, index: number) => (
                  <div
                    key={mini?.id ?? index}
                    onClick={() => handleMiniImageClick(mini, index)}
                    className={`wrap-img ${
                      selectedImage === mini?.id || selectedIndex === index
                        ? "active-slide"
                        : ""
                    }`}
                  >
                    <img src={mini?.image} alt={mini?.image} />
                  </div>
                )
              )}
            </div>

            <div className="carousel">
              <div className="custom-button-swiper">
                <button type="button" onClick={handlePrev}>
                  <img src="/preved.svg" alt="" />
                </button>
                <button type="button" onClick={handleNext}>
                  <img src="/righted.svg" alt="" />
                </button>
              </div>
              <Swiper
                spaceBetween={24}
                modules={[Autoplay]}
                speed={2000}
                slidesPerView={"auto"}
                // autoplay={{ delay: 3000, pauseOnMouseEnter: true }}
                ref={swiperRef}
                onSlideChange={(swiper) => setSelectedIndex(swiper.activeIndex)}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
              >
                {findedProduct?.images?.map((image: ProductImages) => (
                  <SwiperSlide key={image?.id}>
                    <a
                      href={image?.image}
                      data-fancybox="product-gallery"
                      data-caption={findedProduct?.name || ""}
                    >
                      <ImageMagnifier src={image?.image} zoom={1.5} />
                    </a>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Sağ: içerik */}
          <div className="right-content">
            <h1 className="title">{findedProduct?.name}</h1>

            <div className="product-specifications">
              {/* Varyant seçimleri */}
              <div className="selectors">
                {requiresSize && (
                  <label className="selector">
                    <span>{translations["olcu"] || "Size"}</span>
                    <select
                      name="size"
                      value={selectedSize || ""}
                      onChange={(e) => setSelectedSize(e.target.value)}
                      required={requiresSize}
                      aria-invalid={requiresSize && !selectedSize}
                    >
                      <option value="">
                        {translations["olcu_secin"] || "Select"}
                      </option>
                      {sizes.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {requiresColor && (
                  <label className="selector">
                    <span>{translations["reng"] || "Color"}</span>
                    <select
                      name="color"
                      value={selectedColor || ""}
                      onChange={(e) => setSelectedColor(e.target.value)}
                      required={requiresColor}
                      aria-invalid={requiresColor && !selectedColor}
                    >
                      <option value="">
                        {translations["birini_secin"] || "Select"}
                      </option>
                      {colors.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>

              <CorporateRetail />

              <div className="buttons">
                <button
                  type="button"
                  className={isFavorite ? "isfavorite" : ""}
                  onClick={handleFavoriteToggle}
                >
                  {isFavorite
                    ? translations["mehsul_sevimlilerdedir"]
                    : translations["sevimlilere_elave_et"]}
                </button>

                <button
                  type="button"
                  className={isBasket ? "isbasket" : ""}
                  onClick={handleBasketToggle}
                  disabled={disableAddToCart}
                  aria-disabled={disableAddToCart}
                  title={addToCartTitle}
                >
                  {isBasket
                    ? translations["mehsul_sebettedir"]
                    : translations["sebete_at"]}
                </button>
                {/* <button
                  className="see-info"
                  type="button"
                  onClick={() => {
                    setInfoModal(true);
                  }}
                >
                  Məlumat yüklə
                </button> */}
              </div>
            </div>
          </div>
        </div>
        {/* {infoModal && <InfoModal onClose={() => setInfoModal(false)} />} */}

        {/* Ürün bilgileri */}
        <div className="product-information">
          <h3>Product Information</h3>
          <div className="box">
            {findedProduct?.properties && findedProduct?.properties?.length > 0
              ? findedProduct?.properties?.map((p: ProductProperties) => (
                  <div className="item-box" key={p?.id}>
                    <p className="spec">{p?.name}</p>
                    <span
                      className="val"
                      dangerouslySetInnerHTML={{
                        __html: p?.value || "",
                      }}
                    />
                  </div>
                ))
              : null}
          </div>
          <div
            className="description-product-information"
            dangerouslySetInnerHTML={{
              __html: findedProduct?.description || "",
            }}
          />
        </div>

        {/* Diğer görseller */}
        <div className="other-image-container">
          {findedProduct?.image1 && (
            <div className="image-container">
              <a
                href={findedProduct?.image1}
                data-fancybox="product-gallery"
                data-caption={findedProduct?.name || ""}
              >
                <img src={findedProduct?.image1} alt="" />
              </a>
            </div>
          )}
        </div>

        <RecommendedProducts />
      </div>

      <style>{`
        .product-specifications .selectors {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-bottom: 16px;
        }
        .product-specifications .selector {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .product-specifications .selector select {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #e5e7eb;
          border-radius: 6px;
          font-size: 14px;
          background: #fff;
        }
        .product-specifications .buttons {
          display: flex;
          gap: 12px;
          align-items: center;
          flex-wrap: wrap;
        }
        .product-specifications .buttons button[disabled] {
          opacity: 0.6;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default ProductInner;
