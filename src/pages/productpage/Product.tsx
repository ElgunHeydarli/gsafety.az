import React from 'react'
import '../../styles/page_style/product.scss';
import HeroProduct from './uitils/HeroProduct';
import Content from './uitils/Content';
import { useParams, useNavigate } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../context/Atom';
import { usePaths } from '../../context/Paths';
import { LangType } from '../../ui/ProductCard';
import { useSeo } from '../../hooks/useSeo';

const Product: React.FC = () => {

  const { lang } = useParams<{ lang: LangType }>();
  const newLang = useRecoilValue(SelectedLanguageState);
  const navigate = useNavigate();
  const redirectPathByLanguage = usePaths();

  React.useEffect(() => {
    redirectPathByLanguage(newLang, lang, 'products');
  }, [lang, newLang, navigate]);

  const { HelmetCustom } = useSeo('products');

  return (
    <div className='product-page'>
      <HelmetCustom />
      <HeroProduct />
      <Content />
    </div>
  )
}

export default Product