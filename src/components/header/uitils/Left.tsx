import React from 'react';
import { BiSolidGridAlt } from 'react-icons/bi';
import { FaChevronRight } from 'react-icons/fa6';
import { Link, useNavigate } from 'react-router-dom';
import { useRecoilValue, useRecoilState } from 'recoil';
import useGetRequest from '../../../api/customRequest';
import { ServicesCategoriesInterface, ProductInterface } from '../../../api/types';
import {
  SelectedLanguageState,
  ProductsDropdownMenuState,
} from '../../../context/Atom';
import { useHeaderLink, HeaderLinkType } from '../../../hooks/useHeaderLink';
import { useTranslates } from '../../../hooks/useTranslations';
import { Loader } from '../../../ui/Loader';
import { Paths } from '../../../context/Paths';

const getListingPath = (lang: string) =>
  `${Paths.products[lang as keyof typeof Paths.products]}`;

const Left: React.FC = () => {
  const { translations } = useTranslates();
  const lang = useRecoilValue(SelectedLanguageState);
  const { innerData, dataLoading } = useGetRequest<ServicesCategoriesInterface[]>(
    'categories',
    'services_data_key',
  );

  const navigate = useNavigate();
  const { HeaderLink } = useHeaderLink();

  const [dropdown, setDropdown] = useRecoilState(ProductsDropdownMenuState);
  const [openCategoryId, setOpenCategoryId] = React.useState<number | null>(null);

  const toggleCategory = (id: number) => {
    setOpenCategoryId(prev => (prev === id ? null : id));
  };

  const goToCategory = (categoryId: number) => {
    const path = getListingPath(lang);
    navigate(`${path}?category_id=${categoryId}`);
    setDropdown(false);
    setOpenCategoryId(null);
  };

  const goToSubcategory = (subId: number, categoryId: number) => {
    const path = getListingPath(lang);
    navigate(`${path}?category_id=${categoryId}&sub_category_id=${subId}`);
    setDropdown(false);
    setOpenCategoryId(null);
  };

  if (dataLoading) return <Loader />;

  return (
    <div className="left-header">
      <div className="button-all-products" onClick={() => setDropdown(prev => !prev)}>
        <BiSolidGridAlt className="grid-icon" />
        <p>{translations['all_our_products']}</p>
      </div>

      <div className={`dropdown-menu-products-overlay ${dropdown ? 'active' : ''}`}>
        <div className="wrapper">
          <div className="dropdown-menu-products">
            {innerData?.map((data: ServicesCategoriesInterface) => {
              const hasChildren =
                (data?.products?.length ?? 0) > 0 ||
                (data?.subcategories?.length ?? 0) > 0;

              return (
                <div className="category-product" key={data?.id}>
                  <div className="child-primary">
                    <div
                      className="left"
                      role="button"
                      tabIndex={0}
                      onClick={() => goToCategory(data.id)}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') goToCategory(data.id);
                      }}
                      style={{ cursor: 'pointer' }}
                    >
                      <img src={data?.icon ?? ''} alt="" />
                      <h3>{data?.name}</h3>
                    </div>

                    {hasChildren && (
                      <div
                        className="icon-m"
                        style={{
                          minWidth: '40px',
                          width: '40px',
                          height: '40px',
                          minHeight: '40px',
                          overflow: 'hidden',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        onClick={e => {
                          e.stopPropagation();
                          toggleCategory(data?.id);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={e => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            toggleCategory(data?.id);
                          }
                        }}
                      >
                        <FaChevronRight
                          fontSize={28}
                          style={{ width: '100%', height: '100%', padding: '10px' }}
                          className={`chevron ${
                            openCategoryId === data?.id ? 'open' : ''
                          }`}
                        />
                      </div>
                    )}
                  </div>

                  {openCategoryId === data?.id && (data?.products?.length ?? 0) > 0 && (
                    <div className="sub-products-accordion">
                      {data.products!.map((product: ProductInterface) => (
                        <div
                          key={product.id}
                          className="child-primary sub-item"
                          onClick={() => {
                            navigate(
                              `/products/${lang}/${
                                product?.slug?.[lang as keyof typeof product.slug] || ''
                              }`,
                            );
                            setDropdown(false);
                            setOpenCategoryId(null);
                          }}
                        >
                          <div className="left">
                            <h3>{product.name}</h3>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {openCategoryId === data?.id &&
                    (data.subcategories?.length ?? 0) > 0 && (
                      <div className="sub-products-accordion sub-sub-items">
                        {data.subcategories!.map(subCategory => (
                          <div className="subCategory-product" key={subCategory?.id}>
                            <div
                              className="child-primary subcategory-item"
                              onClick={() => goToSubcategory(subCategory.id, data.id)}
                            >
                              <div className="left">
                                <h3>{subCategory.title}</h3>
                              </div>
                              {(subCategory.products?.length ?? 0) > 0 && (
                                <FaChevronRight className="chevron" />
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="links">
        {HeaderLink?.map((item: HeaderLinkType) => (
          <Link to={item?.to || ''} className="header-link" key={item?.id}>
            {item?.title}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Left;
