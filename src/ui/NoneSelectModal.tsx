import React, { ChangeEvent } from 'react';
import { IoIosClose } from "react-icons/io";
import { ProductColors, ProductInterface, ProductSizes } from '../api/types';
import useGetRequest from '../api/customRequest';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { ClickedProductIdState, NoneSelectModalState } from './ProductCard';
import ButtonComponent from './ButtonComponent';
import { useProductFunctions } from '../hooks/useProductFunctions';
import { useTranslates } from '../hooks/useTranslations';
import CorporateRetail, { SelectedCheckbox } from './CorporateRetail';
import { toast } from 'react-toastify';

type Props = {
  divRef: any;
};

export const NoneSelectModal: React.FC<Props> = ({ divRef }) => {
  const selected = useRecoilValue(SelectedCheckbox);
  const { translations } = useTranslates();

  const productId = useRecoilValue(ClickedProductIdState);
  const setOpenModal = useSetRecoilState(NoneSelectModalState);
  const openModal = useRecoilValue(NoneSelectModalState);

  const { cachedData } = useGetRequest<{ products: ProductInterface[] }>(
    'products',
    'product_data_key',
    { enabled: true }
  );

  const data = cachedData?.products ?? [];
  const findedProduct = data.find((p: ProductInterface) => p.id === productId);

  // seçili color/size yönetimi
  const {
    setSelectedColor,
    setSelectedSize,
    handleBasketToggle,
    selectedColor,
    selectedSize
  } = useProductFunctions(findedProduct?.id || 0);

  React.useEffect(() => {
    setSelectedSize('');
    setSelectedColor('');
  }, [openModal, setSelectedColor, setSelectedSize]);

  // Güvenli etiket yardımcıları (yeni: title, eski: value/name)
  const sizeLabel = (s: ProductSizes) => s?.title ?? (s as any)?.value ?? (s as any)?.name ?? '';
  const colorLabel = (c: ProductColors) => c?.title ?? (c as any)?.name ?? '';

  return (
    <div className="content-modal" ref={divRef}>
      <div className="top">
        <div className="top-little-title">
          <h4>
            {translations['select_color']} & {translations['olcu_secin']}
          </h4>
          <p>{translations['title_mini']}</p>
        </div>
        <IoIosClose className="close" onClick={() => setOpenModal(null)} />
      </div>

      <form acceptCharset="UTF-8" className="container">
        {/* SIZE */}
        <div className="size">
          <p>{translations['olcu']}</p>
          <select
            value={selectedSize}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setSelectedSize(e.target.value)
            }
            name="sizes"
          >
            <option value="">{translations['olcu_secin']}</option>
            {findedProduct?.sizes?.map((s: ProductSizes) => (
              <option key={s?.id} value={String(s?.id)}>
                {sizeLabel(s)}
              </option>
            ))}
          </select>
        </div>

        {/* COLOR */}
        <div className="size">
          <p>{translations['select_color']}</p>
          <select
            name="colors"
            value={selectedColor}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              setSelectedColor(e.target.value)
            }
          >
            <option value="">{translations['select_color']}</option>
            {findedProduct?.colors?.map((c: ProductColors) => (
              <option key={c?.id} value={String(c?.id)}>
                {colorLabel(c)}
              </option>
            ))}
          </select>
        </div>

        <CorporateRetail />

        <div className="button">
          <ButtonComponent
            isButton
            class={!selectedColor || !selectedSize ? 'disabled' : ''}
            onClickFunction={() => {
              if (selected === null) {
                toast.info('Retail / Corporate ???');
                return;
              }
              handleBasketToggle();
              setOpenModal(null);
              setSelectedColor('');
              setSelectedSize('');
            }}
            styles={{ width: '100%' }}
            title={translations['sebete_at']}
          />
        </div>
      </form>
    </div>
  );
};
