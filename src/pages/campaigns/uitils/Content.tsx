import React, { ChangeEvent, useEffect, useMemo, useState } from "react";
import { IoGrid } from "react-icons/io5";
import { MdFormatListBulleted } from "react-icons/md";
import ProductCard from "../../../ui/ProductCard";
import Pagination from "../../../ui/Pagination";
import useGetRequest, { baseurl } from "../../../api/customRequest";
import {
  FilterValues,
  ProductFilterInterface,
  ProductInterface,
  ReklamProps,
  ServicesCategoriesInterface,
} from "../../../api/types";
import { Loader } from "../../../ui/Loader";
import axios from "axios";
import { useTranslates } from "../../../hooks/useTranslations";
import { useLocation, useNavigate } from "react-router-dom";

type ChangeDesignType = {
  id: number;
  icon: React.JSX.Element;
};

const PER_PAGE = 9;

const Content: React.FC = () => {
  const { translations } = useTranslates();
  const location = useLocation();
  const navigate = useNavigate();

  const { categoryId, subCategoryId } = useMemo(() => {
    const sp = new URLSearchParams(location.search);
    const cid = sp.get("category_id");
    const sid = sp.get("sub_category_id");
    return {
      categoryId: cid ? Number(cid) : null,
      subCategoryId: sid ? Number(sid) : null,
    };
  }, [location.search]);

  const DesignLink: ChangeDesignType[] = [
    { id: 1, icon: <IoGrid className="grid" /> },
    { id: 2, icon: <MdFormatListBulleted className="list" /> },
  ];
  const [active, setActive] = useState<number>(1);

  const { innerData: CategoriesData, dataLoading: CategoriesLoading } =
    useGetRequest<ServicesCategoriesInterface[]>(
      "categories",
      "services_data_key"
    );
  const categories = CategoriesData ?? [];

  const { dataLoading: FilterLoading, innerData: FilterData } = useGetRequest<
    ProductFilterInterface[]
  >("products/filters", "product_filters_key");
  const hasFilters = FilterData && FilterData.length > 0 ? FilterData : [];

  const [items, setItems] = useState<ProductInterface[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const [properties, setProperties] = useState<Record<number, string>>({});
  const [sortedValue, setSortedValue] = useState<string>(""); // "new" | "old" | ""
  const [categorySelect, setCategorySelect] = useState<number | "">(
    categoryId ?? ""
  );
  const [subCategorySelect, setSubCategorySelect] = useState<number | "">(
    subCategoryId ?? ""
  );

  useEffect(() => {
    setCategorySelect(categoryId ?? "");
    setSubCategorySelect(subCategoryId ?? "");
  }, [categoryId, subCategoryId]);

  const availableSubcategories = useMemo(() => {
    const cat = categories.find((c) => c.id === (categorySelect || categoryId));
    return (cat?.subcategories as any[]) ?? [];
  }, [categories, categorySelect, categoryId]);

  const updateSearch = (mutate: (sp: URLSearchParams) => void) => {
    const sp = new URLSearchParams(location.search);
    mutate(sp);
    navigate(`${location.pathname}?${sp.toString()}`, { replace: true });
  };

  const queryParams = useMemo(() => {
    const params: Record<string, string | number> = {
      page: currentPage,
      per_page: PER_PAGE,
    };

    if (sortedValue) params["sort_type"] = sortedValue;
    if (categoryId) params["category_id"] = categoryId;
    if (subCategoryId) params["sub_category_id"] = subCategoryId;

    Object.entries(properties).forEach(([key, value]) => {
      if (value !== "") params[`properties[${key}]`] = value;
    });

    return params;
  }, [currentPage, sortedValue, properties, categoryId, subCategoryId]);

  useEffect(() => {
    setCurrentPage(1);
  }, [categoryId, subCategoryId]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${baseurl}products/promotion`, {
        params: queryParams,
      });

      const products: ProductInterface[] =
        res?.data?.products ?? res?.data?.data ?? [];
      const total: number =
        typeof res?.data?.total_page_count === "number"
          ? res.data.total_page_count
          : Math.ceil((res?.data?.total ?? products.length) / PER_PAGE) || 1;

      setItems(products);
      setTotalPages(Math.max(total, 1));
    } catch (e) {
      console.error(e);
      setItems([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("➡️ Fetching products with params:", queryParams);
    fetchProducts();
  }, [queryParams]);

  useEffect(() => {
    setCurrentPage(1);
  }, [properties, sortedValue]);

  const onCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setCategorySelect(val ? Number(val) : "");
    setSubCategorySelect("");

    updateSearch((sp) => {
      if (val) sp.set("category_id", String(val));
      else sp.delete("category_id");
      sp.delete("sub_category_id");
      sp.set("page", "1");
    });
  };

  const onSubCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setSubCategorySelect(val ? Number(val) : "");

    updateSearch((sp) => {
      if (!sp.get("category_id") && (categorySelect || categoryId)) {
        sp.set("category_id", String(categorySelect || categoryId));
      }
      if (val) sp.set("sub_category_id", String(val));
      else sp.delete("sub_category_id");
      sp.set("page", "1");
    });
  };

  const { innerData } = useGetRequest<ReklamProps>(
    "advertisement",
    "advertisement-key"
  );

  return (
    <div className="main-content-wrapper">
      <div className="content-wrapper campaign-content">
        <div className="right-content">
          <div className="top-area">
            <div className="sort">
              <p>{translations["sort_by"]}</p>
              <select
                onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                  const val = e.target.value;
                  setSortedValue(val);
                  updateSearch((sp) => {
                    if (val) sp.set("sort_type", val);
                    else sp.delete("sort_type");
                    sp.set("page", "1");
                  });
                }}
                name="position"
                value={sortedValue}
              >
                <option value="">{translations["sort_by"]}</option>
                <option value="new">{translations["yeniden_kohneye"]}</option>
                <option value="old">{translations["kohneden_yeniye"]}</option>
                <option value="discount_high">
                  {translations["discount_high"]}
                </option>
                <option value="discount_low">
                  {translations["discount_low"]}
                </option>
                <option value="stock_high">{translations["stock_high"]}</option>
                <option value="stock_low">{translations["stock_low"]}</option>
              </select>
            </div>

            <div className="change-design">
              {DesignLink?.map((link: ChangeDesignType) => (
                <span
                  className={active === link?.id ? "active" : ""}
                  key={link?.id}
                  onClick={() => setActive(link?.id)}
                >
                  {link.icon}
                </span>
              ))}
            </div>
          </div>

          <div
            className="content"
            style={{
              gridTemplateColumns: loading
                ? "repeat(1, 1fr)"
                : active === 1
                ? "repeat(3, 1fr)"
                : "repeat(2, 1fr)",
            }}
          >
            {loading ? (
              <Loader />
            ) : items && items.length > 0 ? (
              items.map((data: ProductInterface) => (
                <ProductCard key={data.id} productData={data} />
              ))
            ) : (
              <p>Uyğun məhsul tapılmadı</p>
            )}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </div>
        <div className="filter-reklam">
          <div className="filter-area">
            <h2>{translations["filter_title"]}</h2>

            <div className="filters">
              <div className="filter-item">
                <label>{translations["category"] || "Kateqoriya"}</label>
                {CategoriesLoading ? (
                  <Loader
                    css={{ width: "40px", height: "40px", overflow: "hidden" }}
                  />
                ) : (
                  <select value={categorySelect} onChange={onCategoryChange}>
                    <option value="">
                      {translations["birini_secin"] || "Birini seçin"}
                    </option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="filter-item">
                <label>{translations["subcategory"] || "Alt kateqoriya"}</label>
                <select
                  value={subCategorySelect}
                  onChange={onSubCategoryChange}
                  disabled={!categorySelect && !categoryId}
                >
                  <option value="">
                    {translations["birini_secin"] || "Birini seçin"}
                  </option>
                  {availableSubcategories.map((sub: any) => (
                    <option key={sub.id} value={sub.id}>
                      {sub.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="filters">
              {FilterLoading ? (
                <Loader
                  css={{ width: "60px", height: "60px", overflow: "hidden" }}
                />
              ) : (
                hasFilters &&
                hasFilters.length > 0 &&
                hasFilters.map((filter: ProductFilterInterface) => (
                  <div key={filter?.id} className="filter-item">
                    <label>{filter?.name}</label>
                    <select
                      onChange={(e) => {
                        const value = e.target.value;
                        setProperties((prev) => {
                          const updated = { ...prev };
                          if (value === "") {
                            delete updated[filter.id];
                          } else {
                            updated[filter.id] = value;
                          }
                          return updated;
                        });
                      }}
                      value={properties[filter.id] || ""}
                    >
                      <option value="">{translations["birini_secin"]}</option>
                      {filter?.properties.map((prop: FilterValues) => (
                        <option key={prop?.id} value={prop?.value}>
                          {prop?.value}
                        </option>
                      ))}
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
          {innerData?.web && (
            <a href={innerData.web.redirect_url} className="reklam">
              {innerData.web.file_type === "image" ? (
                <img src={innerData.mobile.file} alt="" />
              ) : innerData.web.file_type === "video" ? (
                <video src={innerData.web.file} playsInline muted loop />
              ) : null}
            </a>
          )}
        </div>
        {innerData?.mobile && (
          <a href={innerData.mobile.redirect_url} className="mobileReklam">
            {innerData.mobile.file_type === "image" ? (
              <img src={innerData.mobile.file} alt="" />
            ) : innerData.mobile.file_type === "video" ? (
              <video src={innerData.mobile.file} playsInline muted loop />
            ) : null}
          </a>
        )}
      </div>
    </div>
  );
};

export default Content;
