import React from 'react';
import { IoGrid } from 'react-icons/io5';
import { MdFormatListBulleted } from 'react-icons/md';
import ProductCard from '../../../ui/ProductCard';
import Pagination from '../../../ui/Pagination';
import { ProductInterface } from '../../../api/types';
import useGetRequest from '../../../api/customRequest';
import { Loader } from '../../../ui/Loader';
import { useTranslates } from '../../../hooks/useTranslations';

type ChangeDesignType = {
  id: number;
  icon: React.JSX.Element;
};

const DesignLink: ChangeDesignType[] = [
  {
    id: 1,
    icon: <IoGrid className="grid" />,
  },
  {
    id: 2,
    icon: <MdFormatListBulleted className="list" />,
  },
];

const Container: React.FC = () => {
  const { translations } = useTranslates();

  const [favoriteProducts, setFavoriteProducts] = React.useState<ProductInterface[]>(
    [],
  );
  const { cachedData } = useGetRequest<{ products: ProductInterface[] }>(
    'products',
    'products_key',
    { enabled: true },
  );
  const data = cachedData?.products ?? [];
  const productIds: number[] = JSON.parse(localStorage.getItem('favProducts') || '[]');

  React.useEffect(() => {
    const favProducts = data?.filter((data: ProductInterface) => {
      return productIds?.includes(data?.id);
    });

    setFavoriteProducts(favProducts || []);
  }, [cachedData]);

  const [active, setActive] = React.useState<number>(1);

  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const itemsPerPage = 12;

  const displayedData = favoriteProducts?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const totalPages = Math.ceil(favoriteProducts?.length / itemsPerPage);

  if (!cachedData) return <Loader />;

  if (favoriteProducts?.length === 0)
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
        {translations['sevimli_mehsulunuz_yoxdur']}
      </p>
    );

  return (
    <div className="container-fav">
      <div className="top-sorted-area">
        {/* <div className="sort">
                    <p>{translations['sort_by']}</p>
                    <select name='position'>
                        <option value="">Position</option>
                        <option value="1">top</option>
                        <option value="2">left</option>
                        <option value="3">right</option>
                    </select>
                </div> */}
        <div className="change-design">
          {DesignLink?.map((link: ChangeDesignType) => (
            <span
              className={active === link?.id ? 'active' : ''}
              key={link?.id}
              onClick={() => setActive(link?.id)}
            >
              {link.icon}
            </span>
          ))}
        </div>
      </div>
      <div
        className="grid-fav"
        style={{
          gridTemplateColumns: active === 1 ? 'repeat(4, 1fr)' : 'repeat(2, 1fr)',
        }}
      >
        {displayedData?.map((productData: ProductInterface) => (
          <ProductCard key={productData.id} productData={productData} />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={page => setCurrentPage(page)}
      />
    </div>
  );
};

export default Container;
