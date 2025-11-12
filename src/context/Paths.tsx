import { useLocation, useNavigate } from 'react-router-dom';

export const Paths = {
  homepage: { default: '/', az: '/az', en: '/en', ru: '/ru' },
  about: { az: '/az/haqqımızda', en: '/en/about', ru: '/ru/о-нас' },
  services: { az: '/az/servislər', en: '/en/services', ru: '/ru/услуги' },
  partners: { az: '/az/partnyorlar', en: '/en/partners', ru: '/ru/партнеры' },
  blog: { az: '/az/bloq', en: '/en/blog', ru: '/ru/блог' },
  contact: { az: '/az/əlaqə', en: '/en/contact', ru: '/ru/контакт' },
  products: { az: '/az/məhsullar', en: '/en/products', ru: '/ru/продукты' },
  campaign: { az: '/az/kampaniyalar', en: '/en/campaigns', ru: '/ru/кампании' },
  favorites: { az: '/az/sevimlilər', en: '/en/favorites', ru: '/ru/избранное' },
  cart: { az: '/az/səbət', en: '/en/cart', ru: '/ru/корзина' },
};

export const usePaths = () => {
  const navigate = useNavigate();
  const location = useLocation(); //

  const redirectPathByLanguage = (
    newLang?: string,
    lang?: string,
    pathKey: keyof typeof Paths = 'homepage',
  ) => {
    if (newLang && newLang !== lang) {
      const pathObject = Paths[pathKey];
      if (pathObject && newLang in pathObject) {
        const newPath = pathObject[newLang as keyof typeof pathObject];
        if (newPath) {
          // ✅ query ve hash'i koru
          const search = location.search || '';
          const hash = location.hash || '';
          navigate(`${newPath}${search}${hash}`, { replace: true });
        }
      }
    }
  };

  return redirectPathByLanguage;
};
