import { SlugType } from "../ui/ProductCard";

interface BaseInterface {
  id: number;
}

export interface Logos extends BaseInterface {
  header_logo: string;
  footer_logo: string;
  header_alt: string;
  footer_alt: string;
  header_title: string;
  footer_title: string;
}

export interface Meta {
  title: string;
  description: string;
}

export interface HeroInterface extends BaseInterface {
  title: string;
  image: string;
  video: string;
  description: string;
}

export interface PartnersInterface extends BaseInterface {
  title: string;
  image: string;
}

export interface BannerInterface extends BaseInterface {
  title: string;
  name: string;
  link: string;
  image: string;
}

export interface SolutionsInterface extends BaseInterface {
  title: string;
  image: string;
  description: string;
}

export interface SnippetsInterface extends BaseInterface {
  title: string;
  image: string;
}

export interface HeroAboutInterface extends BaseInterface {
  title: string;
  description: string;
  image: string;
  icon: string;
}

export interface HistoricalInterface extends BaseInterface {
  title: string;
  description: string;
  name: string;
  image: string;
}

export interface WhoMattersInterface extends BaseInterface {
  title: string;
  description: string;
  image: string;
}

export type SectionAboutText = {
  title: string;
  description: string;
};

export interface AboutTextSectionInterface {
  section_first: SectionAboutText;
  section_second: SectionAboutText;
  section_third: SectionAboutText;
}

export interface ServicesInterfaceFeature extends BaseInterface {
  id: number;
  title: string;
  sub_title: string;
  slug: SlugType;
  description: string;
  meta_title: string;
  meta_description: string;
  alt_image1: string;
  alt_image2: string;
  image1: string;
  image2: string;
}

export interface ServicesSubCategoriesInterface extends BaseInterface {
  title: string;
  products: ProductInterface[];
}

export interface ServicesCategoriesInterface extends BaseInterface {
  name: string;
  description: string;
  slug: SlugType;
  image: string;
  sort_order: string | null;
  products?: ProductInterface[];
  subcategories?: ServicesSubCategoriesInterface[];
  icon?: string;
}

export interface ProductColors extends BaseInterface {
  product_id: number;
  name?: string;
  title?: string;
  color_code: string;
  color_image: string;
  sort_order: number;
}

export interface Reklam {
  file: string;
  file_type: string;
  redirect_url: string;
}
export interface ReklamProps{
  mobile:Reklam,
  web:Reklam
}

export interface ProductImages extends BaseInterface {
  image: string;
}

export interface ProductProperties extends BaseInterface {
  name: string;
  value: string;
}

export interface ProductSizes extends BaseInterface {
  name?: string;
  title?: string;
  value: string;
}

export interface ProductInterface extends BaseInterface {
  reference: string;
  sku: string;
  name: string;
  description: string;
  price: string;
  discount_price: string;
  main_image: string;
  is_featured: boolean;
  product_count: number;
  slug: SlugType;
  meta: Meta;
  categories: ServicesCategoriesInterface[];
  colors: ProductColors[];
  properties: ProductProperties[];
  image1: string;
  images: ProductImages[];
  sizes: ProductSizes[];
}

export interface ServiceHeroInterface extends BaseInterface {
  title: string;
  image: string;
  image_alt: string;
}

export interface ContactHeroInterface extends BaseInterface {
  title: string;
  image: string;
  image_alt: string;
}

export interface ContactInformationsInterface extends BaseInterface {
  title: string;
  value: string;
  image: string;
}

export interface SocialMediaInterface extends BaseInterface {
  image: string;
  link: string;
}

export interface ContactTitles extends BaseInterface {
  title: string;
  special_title: string;
  description: string;
}

export interface SocialFooterType extends BaseInterface {
  image: string;
  link: string;
}

export interface HeroBlogInterface extends BaseInterface {
  title: string;
  image: string;
}

export interface HeroPartnersInterface extends BaseInterface {
  title: string;
  image: string;
}

export interface BlogInterface extends BaseInterface {
  title: string;
  slug: SlugType;
  description: string;
  short_description: string;
  image: string;
  created_at: string;
}

export interface MainBasketInterface extends BaseInterface {
  product: {
    id: number;
    name: string;
    slug: SlugType;
    original_price: number;
    discount_price: number;
    discount_rate: number;
    main_image: string;
    sku: string;
  };
  color: {
    id: number;
    name: string;
    code: string;
    image: string;
  };
  size: {
    id: number;
    name: string;
    value: string;
  };
  price: number;
  quantity: number;
  subtotal: number;
}

export interface HeroProducts extends BaseInterface {
  title: string;
  image: string;
}

export interface FilterValues extends BaseInterface {
  value: string;
}

export interface ProductFilterInterface extends BaseInterface {
  filter_type: string;
  name: string;
  properties: FilterValues[];
}

export interface Seo extends BaseInterface {
  key: string;
  meta_title: string;
  meta_description: string;
}
