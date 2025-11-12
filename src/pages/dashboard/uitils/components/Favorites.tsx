import React from 'react';
import useGetRequest from '../../../../api/customRequest';
import { ProductInterface } from '../../../../api/types';
import ProductCard from '../../../../ui/ProductCard';
import { Loader } from '../../../../ui/Loader';
import Pagination from '../../../../ui/Pagination';
import { useTranslates } from '../../../../hooks/useTranslations';
import { useSeo } from '../../../../hooks/useSeo';

const Favorites: React.FC = () => {
  const { translations } = useTranslates();

  const [favoriteProducts, setFavoriteProducts] = React.useState<ProductInterface[]>(
    [],
  );
  const { cachedData } = useGetRequest<{ products: ProductInterface[] }>(
    'products',
    'products_key',
  );
  const data = cachedData?.products ?? [];
  const productIds: number[] = JSON.parse(localStorage.getItem('favProducts') || '[]');

  React.useEffect(() => {
    const favProducts = data?.filter((data: ProductInterface) => {
      return productIds?.includes(data?.id);
    });

    setFavoriteProducts(favProducts || []);
  }, [data]);

  const [currentPage, setCurrentPage] = React.useState<number>(1);
  const itemsPerPage = 12;

  const displayedData = favoriteProducts?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  );

  const totalPages = Math.ceil(favoriteProducts?.length / itemsPerPage);

  const { HelmetCustom } = useSeo('dashboard_favorites');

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
    <div className="component">
      <HelmetCustom />
      <div className="grid-fav-dash">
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

export default Favorites;
