import React from 'react';
import { toast } from 'react-toastify';
import { useAuth } from './useAuth';
import axios from 'axios';
import { baseurl } from '../api/customRequest';
// import { useSetRecoilState } from 'recoil';
// import { ClickedProductIdState } from '../ui/ProductCard';
import { useTranslates } from './useTranslations';

export type BasketItem = {
  productId: number;
  color?: string; // opsiyonel
  size?: string;  // opsiyonel
};

export interface InCartProductInterface {
  cart_id: string;
  product: {
    id: number;
    name: string;
    price: string;
    image: string;
  };
  color: {
    id: number;
    name: string;
    color_code: string;
    color_image: string;
  } | null;
  size: {
    id: number;
    name: string;
    value: string;
  } | null;
  cart_summary: {
    total_amount: number;
    item_count: number;
    total_items: number;
  };
  quantity: number;
  subtotal: number;
}

export const useProductFunctions = (productId: number) => {
  const { isAuth } = useAuth();
  const { translations } = useTranslates();
  // const setClickedProduct = useSetRecoilState(ClickedProductIdState);

  const [isFavorite, setIsFavorite] = React.useState<boolean>(false);
  const [isBasket, setIsBasket] = React.useState<boolean>(false);

  const [selectedColor, setSelectedColor] = React.useState<string>('');
  const [selectedSize, setSelectedSize] = React.useState<string>('');

  // Seçimleri localStorage -> server
  const sendToServerInstant = async () => {
    try {
      const baskets: BasketItem[] = JSON.parse(localStorage.getItem('basketProducts') || '[]');

      const sendData = baskets.map((item: BasketItem) => {
        const payload: any = {
          product_id: Number(item.productId),
          quantity: 1,
        };
        // yalnız seçilmişse ekle
        if (item.color) payload.color_id = Number(item.color);
        if (item.size)  payload.size_id  = Number(item.size);
        return payload;
      });

      const res = await axios.post(
        `${baseurl}cart/add-multiple`,
        { products: sendData },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('tkn_gsv')}`,
            'Content-Type': 'application/json',
          },
        },
      );

      if (res.data) {
        localStorage.removeItem('basketProducts');
        toast.success(translations['secdiyiniz_mehsul_sebettedir'], {
          position: 'bottom-right',
        });
      } else {
        console.log(res.status);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Tek ürün server’a
  const toggleBasketServer = async () => {
    try {
      const payload: any = {
        product_id: Number(productId),
        quantity: 1,
      };
      // yalnız seçilmişse ekle
      if (selectedColor) payload.color_id = Number(selectedColor);
      if (selectedSize)  payload.size_id  = Number(selectedSize);

      const res = await axios.post(`${baseurl}cart/add`, payload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('tkn_gsv')}`,
          'Content-Type': 'application/json',
        },
      });

      if (res.data) {
        toast.success(translations['mehsul_sebetinize_elave_edildi'], {
          position: 'bottom-right',
        });
      } else {
        toast.error(translations['mehsul_sebete_elave_edilmedi'], {
          position: 'bottom-right',
        });
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          toast.info(translations['mehsul_bitib']);
        }
      } else {
        toast.error(`${translations['mehsul_sebete_elave_edilmedi']} (Server error)`, {
          position: 'bottom-right',
        });
      }
      console.log(error);
    }
  };

  const checkIfBasket = () => {
    const favs = JSON.parse(localStorage.getItem('favProducts') || '[]');
    const baskets: BasketItem[] = JSON.parse(localStorage.getItem('basketProducts') || '[]');

    setIsFavorite(favs.includes(productId));

    const isInBasket = baskets.some(
      (item) =>
        item.productId === productId &&
        (item.color || '') === (selectedColor || '') &&
        (item.size  || '') === (selectedSize  || '')
    );
    setIsBasket(isInBasket);
  };

  const handleFavoriteToggle = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const favs: number[] = JSON.parse(localStorage.getItem('favProducts') || '[]');
    let updatedFavs;

    if (favs.includes(productId)) {
      updatedFavs = favs.filter(id => id !== productId);
      toast.info(translations['sevimlilerden_cixarildi'], { position: 'bottom-right' });
    } else {
      updatedFavs = [...favs, productId];
      toast.success(translations['sevimlilere_elave_edildi'], {
        position: 'bottom-right',
      });
    }

    localStorage.setItem('favProducts', JSON.stringify(updatedFavs));
    setIsFavorite(updatedFavs.includes(productId));
  };

  const handleBasketToggle = (e?: React.MouseEvent) => {
    e?.stopPropagation();

    // ARTIK VARYANT ZORUNLU DEĞİL — sadece tıklanan ürünü ekle/çıkar
    if (isAuth) {
      toggleBasketServer();
    } else {
      const baskets: BasketItem[] = JSON.parse(localStorage.getItem('basketProducts') || '[]');

      const variantColor = selectedColor || ''; // boş olabilir
      const variantSize  = selectedSize  || ''; // boş olabilir

      const existingIndex = baskets.findIndex(
        (item) =>
          item.productId === productId &&
          (item.color || '') === variantColor &&
          (item.size  || '') === variantSize
      );

      let updatedBasket: BasketItem[];

      if (existingIndex !== -1) {
        updatedBasket = baskets.filter((_, index) => index !== existingIndex);
        toast.info(translations['mehsul_sebetinizden_cixarildi'], {
          position: 'bottom-right',
        });
      } else {
        updatedBasket = [
          ...baskets,
          { productId, color: variantColor, size: variantSize },
        ];
        toast.success(translations['mehsul_sebetinize_elave_edildi'], {
          position: 'bottom-right',
        });
      }

      localStorage.setItem('basketProducts', JSON.stringify(updatedBasket));

      const isNowInBasket = updatedBasket.some(
        (item) =>
          item.productId === productId &&
          (item.color || '') === variantColor &&
          (item.size  || '') === variantSize
      );
      setIsBasket(isNowInBasket);
    }
  };

  React.useEffect(() => {
    checkIfBasket();
    window.addEventListener('storage', checkIfBasket);
    return () => window.removeEventListener('storage', checkIfBasket);
  }, [productId, selectedColor, selectedSize]);

  return {
    handleFavoriteToggle,
    handleBasketToggle,
    isFavorite,
    isBasket,
    selectedColor,
    setSelectedColor,
    selectedSize,
    setSelectedSize,
    sendToServerInstant,
  };
};
