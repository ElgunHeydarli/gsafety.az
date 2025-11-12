import React from 'react';
import BreadCrumb from '../../ui/BreadCrumb';
import Header from '../../components/header/Header';
import '../../styles/page_style/cart.scss';
import { MainBasketInterface, ProductInterface } from '../../api/types';
import useGetRequest, { baseurl } from '../../api/customRequest';
import { toast } from 'react-toastify';
import { BasketItem } from '../../hooks/useProductFunctions';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Loader } from '../../ui/Loader';
import { useAuth } from '../../hooks/useAuth';
import RenderRealBasketProducts from './RenderRealBasketProducts';
import DefaultBasketProducts from './DefaultBasketProducts';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslates } from '../../hooks/useTranslations';
import { useSeo } from '../../hooks/useSeo';
import { usePaths } from '../../context/Paths';
import { LangType } from '../../ui/ProductCard';
import RecommendedProducts from '../productpage/uitils/RecommendedProducts';

const CartPage: React.FC = () => {
  const { lang } = useParams<{ lang: LangType }>();
  const newLang = useRecoilValue(SelectedLanguageState);
  const navigate = useNavigate();
  const redirectPathByLanguage = usePaths();

  React.useEffect(() => {
    redirectPathByLanguage(newLang, lang, 'cart');
  }, [lang, newLang, navigate]);

  const { HelmetCustom } = useSeo('cart');

  const { translations } = useTranslates();

  const { isAuth } = useAuth();

  // basket data on reel db
  const {
    data: ServerCardData,
    isLoading: LoadingServerCardData,
    refetch,
  } = useQuery<MainBasketInterface[]>({
    enabled: !!isAuth,
    queryKey: ['cart_key', lang],
    queryFn: async () => {
      const res = await axios.get(`${baseurl}cart`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('tkn_gsv')}`,
        },
      });
      return res.data?.data?.items;
    },
  });

  const [basketProducts, setBasketProducts] = React.useState<ProductInterface[]>([]);
  const { cachedData } = useGetRequest<{ products: ProductInterface[] }>(
    'products',
    'products_key',
    { enabled: true },
  );
  const data = cachedData?.products ?? [];
  const baskets: BasketItem[] = JSON.parse(
    localStorage.getItem('basketProducts') || '[]',
  );

  React.useEffect(() => {
    const basketProd = data?.filter((data: ProductInterface) =>
      baskets?.some(item => item.productId === data.id),
    );
    setBasketProducts(basketProd || []);
  }, [cachedData]);

  const [openCheckout, setOpenCheckout] = React.useState<boolean>(false);

  // outside click on the checkout modal
  const modalRef = React.useRef<HTMLDivElement | null>(null);
  const handleOutside = (e: MouseEvent) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      setOpenCheckout(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  //remove product from basket (isAuth)
  const [loading, setLoading] = React.useState<boolean>(false);
  const removeProduct = async (
    id: number,
    quantity: number,
    color_id: number,
    size_id: number,
  ) => {
    setLoading(true);
    try {
      const data = {
        product_id: id,
        quantity: quantity,
        color_id: color_id,
        size_id: size_id,
      };

      const res = await axios.post(`${baseurl}cart/clear-product-attributes`, data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('tkn_gsv')}`,
        },
      });
      if (res.data) {
        toast.success(translations['mehsul_silindi']);
        refetch();
      }
    } catch (error) {
      toast.error(translations['problem_oldu']);
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // remove product from basket
  const handleRemoveProductFromBasket = (id: number) => {
    const filteredProduct = basketProducts?.filter(
      (product: ProductInterface) => product?.id !== id,
    );
    setBasketProducts(filteredProduct || []);
    toast.success(translations['mehsul_silindi'], {
      position: 'bottom-right',
    });
    localStorage.setItem('basketProducts', JSON.stringify(filteredProduct));
  };

  // handle quantity
  const [productCount, setProductCount] = React.useState<{ [key: number]: number }>({});

  // +
  const handleIncrement = (id: number) => {
    setProductCount(prevCount => ({
      ...prevCount,
      [id]: (prevCount[id] || 1) + 1,
    }));
  };

  // -
  const handleDecrement = (id: number) => {
    setProductCount(prevCount => ({
      ...prevCount,
      [id]: Math.max(1, (prevCount[id] || 1) - 1),
    }));
  };

  React.useEffect(() => {
    refetch();
  }, [lang, newLang]);

  if (LoadingServerCardData) {
    return <Loader />;
  }

  if (!isAuth && basketProducts?.length === 0)
    return (
      <p
        style={{
          width: '100%',
          height: '50vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#505050',
          fontWeight: '400',
          fontSize: '18px',
        }}
      >
        {translations['sebetiniz_bosdur']}
      </p>
    );

  if (isAuth && ServerCardData?.length === 0)
    return (
      <p
        style={{
          width: '100%',
          height: '50vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#505050',
          fontWeight: '400',
          fontSize: '18px',
        }}
      >
        {translations['sebetiniz_bosdur']}
      </p>
    );

  return (
    <div className="cart-page">
      <HelmetCustom />
      <Header />
      <BreadCrumb colorChange pagename="Cart" />
      {isAuth ? (
        <RenderRealBasketProducts
          modalRef={modalRef}
          openCheckout={openCheckout}
          setOpenCheckout={setOpenCheckout}
          handleDecrement={handleDecrement}
          handleIncrement={handleIncrement}
          productCount={productCount}
          removeProduct={removeProduct}
          loading={loading}
          ServerCardData={(ServerCardData as MainBasketInterface[]) || []}
        />
      ) : (
        <div className="cart">
          <h1>Cart</h1>
          <DefaultBasketProducts
            basketProducts={(basketProducts as ProductInterface[]) || []}
            handleDecrement={handleDecrement}
            handleIncrement={handleIncrement}
            handleRemoveProductFromBasket={handleRemoveProductFromBasket}
            productCount={productCount}
          />
          <div className="add-to-cart-button">
            <button
              onClick={() => {
                navigate('/sign-in');
              }}
              type="button"
            >
              {translations['sifaris_et']}
            </button>
          </div>
        </div>
      )}
      <RecommendedProducts />
    </div>
  );
};

export default CartPage;
