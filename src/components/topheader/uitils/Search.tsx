import React, { ChangeEvent } from 'react';
import { useMobileSize } from '../../../hooks/useMobileSize';
import { IoCloseCircleOutline } from 'react-icons/io5';
import useGetRequest from '../../../api/customRequest';
import { ProductInterface } from '../../../api/types';
import { Link } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { SelectedLanguageState } from '../../../context/Atom';
import { useTranslates } from '../../../hooks/useTranslations';

const Search: React.FC = () => {
  const { translations } = useTranslates();

  const lang = useRecoilValue(SelectedLanguageState);
  const [searchTerms, setSearchTerms] = React.useState<string>('');

  const { innerData } = useGetRequest<{ products: ProductInterface[] }>(
    'products',
    'product_data_key',
    {
      enabled: searchTerms?.length > 0,
    },
  );
  const mainData = innerData ? innerData?.products ?? [] : [];

  const { isMobile } = useMobileSize();

  const [searchModal, setSearchModal] = React.useState<boolean>(false);

  const searchModalRef = React.useRef<HTMLDivElement | null>(null);

  const handleOutside = (e: MouseEvent) => {
    if (searchModalRef.current && !searchModalRef.current.contains(e.target as Node)) {
      setSearchModal(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // search
  const [filteredSearchs, setFilteredSearchs] = React.useState<ProductInterface[]>([]);
  const [isSearched, setIsSearched] = React.useState<boolean>(false);

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerms(e.target.value);
  };

  React.useEffect(() => {
    setIsSearched(false);
    if (searchTerms.trim().length > 0) {
      setIsSearched(true);
      const normalizedSearch = searchTerms.toLowerCase().trim();
      const filtered =
        mainData?.filter((product: ProductInterface) => {
          return product.name?.toLowerCase().includes(normalizedSearch);
        }) || [];

      setFilteredSearchs(filtered);
    } else {
      setFilteredSearchs([]);
      setIsSearched(false);
    }
  }, [searchTerms, innerData]);

  // oustide click search modal on desktop
  const divRef = React.useRef<HTMLDivElement | null>(null);
  const outsideClickSearchModal = (e: MouseEvent) => {
    if (divRef.current && !divRef.current.contains(e.target as Node)) {
      setIsSearched(false);
    }
  };

  React.useEffect(() => {
    document.addEventListener('mousedown', outsideClickSearchModal);
    return () => document.removeEventListener('mousedown', outsideClickSearchModal);
  }, []);

  // searchmobile
  const [filteredSearchsMobile, setFilteredSearchsMobile] = React.useState<
    ProductInterface[]
  >([]);
  const [isSearchedMobile, setIsSearchedMobile] = React.useState<boolean>(false);
  const [searchTermsMobile, setSearchTermsMobile] = React.useState<string>('');

  const handleSearchMobile = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTermsMobile(e.target.value);
  };

  React.useEffect(() => {
    setIsSearchedMobile(false);
    if (searchTermsMobile.trim().length > 0) {
      setIsSearchedMobile(true);
      const normalizedSearch = searchTermsMobile.toLowerCase().trim();
      const filtered =
        mainData?.filter((product: ProductInterface) => {
          return product.name?.toLowerCase().includes(normalizedSearch);
        }) || [];

      setFilteredSearchsMobile(filtered);
    } else {
      setFilteredSearchsMobile([]);
      setIsSearchedMobile(false);
    }
  }, [searchTermsMobile, innerData]);

  return (
    <div
      className="search"
      onClick={() => {
        if (isMobile) {
          setSearchModal(true);
        } else {
          setSearchModal(false);
        }
      }}
    >
      <input
        type="search"
        placeholder={translations['search']}
        onChange={handleSearch}
        value={searchTerms}
      />
      <img src="/ic_baseline-search.svg" className="icon-search" alt="search" />
      {isSearched ? (
        <div ref={divRef} className="searched-items">
          {isSearched && filteredSearchs?.length > 0 ? (
            filteredSearchs?.map((result: ProductInterface) => (
              <Link
                onClick={() => {
                  setSearchModal(false);
                  setFilteredSearchs([]);
                  setSearchTerms('');
                }}
                to={`/products/${lang}/${
                  result?.slug[lang as keyof typeof result.slug]
                }`}
                key={result?.id}
                className="result-item"
              >
                <div className="left">
                  <img
                    src={
                      result?.images && result?.images?.length > 0 && result?.images[0]
                        ? result?.images[0]?.image || ''
                        : ''
                    }
                    alt=""
                  />
                  <div className="right">
                    {result?.discount_price ? (
                      <span className="price">
                        {result?.price + result.discount_price} azn
                        <p className="reel-price">{result?.price} azn</p>
                      </span>
                    ) : (
                      <span className="price">
                        <p className="reel-price">{result?.price} azn</p>
                      </span>
                    )}
                    <p className="prod-name">{result?.name}</p>
                  </div>
                </div>
                <button type="button" className="show">
                  Show product
                </button>
              </Link>
            ))
          ) : (
            <p>Axtarışınıza uyğun nəticə tapılmadı</p>
          )}
        </div>
      ) : null}
      <div className={`search-modal ${searchModal ? 'active' : ''}`}>
        <div ref={searchModalRef} className={`modal ${searchModal ? 'active' : ''}`}>
          <IoCloseCircleOutline
            style={{
              zIndex: 1000000,
              cursor: 'pointer',
              fontSize: '38px',
            }}
            className="close"
            onClick={e => {
              e.stopPropagation();
              setSearchModal(false);
            }}
          />
          <div className="head">
            <h2>{translations['Search']}</h2>
            <input
              type="search"
              placeholder={translations['search']}
              onChange={handleSearchMobile}
              value={searchTermsMobile}
            />
          </div>
          <div className="content">
            {isSearchedMobile ? (
              <div className="searched-items">
                {isSearchedMobile && filteredSearchsMobile?.length > 0 ? (
                  filteredSearchsMobile?.map((result: ProductInterface) => (
                    <Link
                      onClick={e => {
                        e.stopPropagation();
                        setSearchModal(false);
                        setFilteredSearchsMobile([]);
                        setSearchTermsMobile('');
                      }}
                      to={`/products/${lang}/${
                        result?.slug[lang as keyof typeof result.slug]
                      }`}
                      key={result?.id}
                      className="result-item"
                    >
                      <div className="left">
                        <img
                          src={
                            result?.images &&
                            result?.images?.length > 0 &&
                            result?.images[0]
                              ? result?.images[0]?.image || ''
                              : ''
                          }
                          alt=""
                        />
                        <div className="right">
                          {result?.discount_price ? (
                            <span className="price">
                              {result?.price + result.discount_price} azn
                              <p className="reel-price">{result?.price} azn</p>
                            </span>
                          ) : (
                            <span className="price">
                              <p className="reel-price">{result?.price} azn</p>
                            </span>
                          )}
                          <p className="prod-name">{result?.name}</p>
                        </div>
                      </div>
                      <button type="button" className="show">
                        Show product
                      </button>
                    </Link>
                  ))
                ) : (
                  <p>Axtarışınıza uyğun nəticə tapılmadı</p>
                )}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;
