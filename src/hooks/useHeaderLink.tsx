import { useRecoilValue } from 'recoil';
import { Paths } from '../context/Paths';
import { SelectedLanguageState } from '../context/Atom';
import { useTranslates } from './useTranslations';

export interface HeaderLinkType {
  id: number;
  title: string;
  to: string;
}

export type ChildCategory = {
  id: number;
  title: string;
  to?: string;
};
export type CategoryInner = {
  id: number;
  title: string;
  to?: string;
  childCategory?: ChildCategory[];
};

export interface ProductCategoryLinksInterface {
  id: number;
  categoryName: string;
  logo: string;
  categoryInner?: CategoryInner[];
}

export type FooterLinks = {
  id: number;
  title: string;
  to?: string;
  icon?: string;
};

export interface FooterLinkType {
  id: number;
  mainTitle: string;
  links: FooterLinks[];
}

export const useHeaderLink = () => {
  const lang = useRecoilValue(SelectedLanguageState);

  const { translations } = useTranslates();

  const HeaderLink: HeaderLinkType[] = [
    {
      id: 1,
      title: translations['home'],
      to: Paths.homepage[lang as keyof typeof Paths.homepage],
    },
    {
      id: 2,
      title: translations['about'],
      to: Paths.about[lang as keyof typeof Paths.about],
    },
    {
      id: 3,
      title: translations['services'],
      to: Paths.services[lang as keyof typeof Paths.services],
    },
    {
      id: 7,
      title: translations['products'],
      to: Paths.products[lang as keyof typeof Paths.products],
    },
    {
      id: 8,
      title: translations['campaigns'],
      to: Paths.campaign[lang as keyof typeof Paths.campaign],
    },
    {
      id: 4,
      title: translations['partners'],
      to: Paths.partners[lang as keyof typeof Paths.partners],
    },
    {
      id: 5,
      title: translations['blog'],
      to: Paths.blog[lang as keyof typeof Paths.blog],
    },
    {
      id: 6,
      title: translations['contact'],
      to: Paths.contact[lang as keyof typeof Paths.contact],
    },
  ];

  const ProductCategoryLinks: ProductCategoryLinksInterface[] = [
    {
      id: 1,
      categoryName: 'Head Protection',
      logo: '/icon1.svg',
      categoryInner: [
        {
          id: 2,
          title: 'Head protection child',
          childCategory: [
            {
              id: 3,
              title: 'child in child',
            },
            {
              id: 4,
              title: 'child in child',
            },
            {
              id: 5,
              title: 'child in child',
            },
            {
              id: 6,
              title: 'child in child',
            },
          ],
        },
        {
          id: 7,
          title: 'Head protection child',
          childCategory: [
            {
              id: 8,
              title: 'child in child',
            },
            {
              id: 9,
              title: 'child in child',
            },
            {
              id: 10,
              title: 'child in child',
            },
            {
              id: 11,
              title: 'child in child',
            },
          ],
        },
        {
          id: 12,
          title: 'Head protection child',
        },
        {
          id: 13,
          title: 'Head protection child',
        },
        {
          id: 14,
          title: 'Head protection child',
          childCategory: [
            {
              id: 15,
              title: 'child in child',
            },
            {
              id: 16,
              title: 'child in child',
            },
            {
              id: 17,
              title: 'child in child',
            },
            {
              id: 18,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 19,
      categoryName: 'Eye & Face Protection',
      logo: '/icon2.svg',
      categoryInner: [
        {
          id: 20,
          title: 'protection child',
          childCategory: [
            {
              id: 21,
              title: 'child in child',
            },
            {
              id: 22,
              title: 'child in child',
            },
            {
              id: 23,
              title: 'child in child',
            },
            {
              id: 24,
              title: 'child in child',
            },
          ],
        },
        {
          id: 25,
          title: 'protection child',
          childCategory: [
            {
              id: 26,
              title: 'child in child',
            },
            {
              id: 27,
              title: 'child in child',
            },
            {
              id: 28,
              title: 'child in child',
            },
            {
              id: 29,
              title: 'child in child',
            },
          ],
        },
        {
          id: 30,
          title: 'protection child',
        },
        {
          id: 31,
          title: 'protection child',
        },
        {
          id: 32,
          title: 'protection child',
          childCategory: [
            {
              id: 33,
              title: 'child in child',
            },
            {
              id: 34,
              title: 'child in child',
            },
            {
              id: 35,
              title: 'child in child',
            },
            {
              id: 36,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 37,
      categoryName: 'Hand Protection',
      logo: '/icon3.svg',
      categoryInner: [
        {
          id: 38,
          title: 'protection child',
          childCategory: [
            {
              id: 39,
              title: 'child in child',
            },
            {
              id: 40,
              title: 'child in child',
            },
          ],
        },
        {
          id: 41,
          title: 'protection child',
          childCategory: [
            {
              id: 41,
              title: 'child in child',
            },
            {
              id: 42,
              title: 'child in child',
            },
            {
              id: 43,
              title: 'child in child',
            },
            {
              id: 44,
              title: 'child in child',
            },
          ],
        },
        {
          id: 45,
          title: 'protection child',
        },
        {
          id: 46,
          title: 'protection child',
          childCategory: [
            {
              id: 47,
              title: 'child in child',
            },
            {
              id: 48,
              title: 'child in child',
            },
          ],
        },
        {
          id: 49,
          title: 'protection child',
          childCategory: [
            {
              id: 50,
              title: 'child in child',
            },
            {
              id: 51,
              title: 'child in child',
            },
            {
              id: 52,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 53,
      categoryName: 'Respiratory Protection',
      logo: '/icon4.svg',
      categoryInner: [
        {
          id: 54,
          title: 'protection child',
          childCategory: [
            {
              id: 55,
              title: 'child in child',
            },
            {
              id: 56,
              title: 'child in child',
            },
          ],
        },
        {
          id: 57,
          title: 'protection child',
          childCategory: [
            {
              id: 58,
              title: 'child in child',
            },
            {
              id: 59,
              title: 'child in child',
            },
            {
              id: 60,
              title: 'child in child',
            },
            {
              id: 61,
              title: 'child in child',
            },
          ],
        },
        {
          id: 62,
          title: 'protection child',
        },
        {
          id: 63,
          title: 'protection child',
          childCategory: [
            {
              id: 64,
              title: 'child in child',
            },
            {
              id: 65,
              title: 'child in child',
            },
          ],
        },
        {
          id: 66,
          title: 'protection child',
          childCategory: [
            {
              id: 67,
              title: 'child in child',
            },
            {
              id: 68,
              title: 'child in child',
            },
            {
              id: 69,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 70,
      categoryName: 'Safety & Non Safety Footwear',
      logo: '/icon5.svg',
      categoryInner: [
        {
          id: 71,
          title: 'protection child',
          childCategory: [
            {
              id: 72,
              title: 'child in child',
            },
            {
              id: 73,
              title: 'child in child',
            },
          ],
        },
        {
          id: 74,
          title: 'protection child',
          childCategory: [
            {
              id: 75,
              title: 'child in child',
            },
            {
              id: 76,
              title: 'child in child',
            },
            {
              id: 77,
              title: 'child in child',
            },
            {
              id: 78,
              title: 'child in child',
            },
          ],
        },
        {
          id: 79,
          title: 'protection child',
        },
        {
          id: 80,
          title: 'protection child',
          childCategory: [
            {
              id: 81,
              title: 'child in child',
            },
            {
              id: 82,
              title: 'child in child',
            },
          ],
        },
        {
          id: 83,
          title: 'protection child',
          childCategory: [
            {
              id: 84,
              title: 'child in child',
            },
            {
              id: 85,
              title: 'child in child',
            },
            {
              id: 86,
              title: 'child in child',
            },
          ],
        },
        {
          id: 87,
          title: 'protection child',
          childCategory: [
            {
              id: 88,
              title: 'child in child',
            },
            {
              id: 89,
              title: 'child in child',
            },
            {
              id: 90,
              title: 'child in child',
            },
          ],
        },
        {
          id: 91,
          title: 'protection child',
          childCategory: [
            {
              id: 92,
              title: 'child in child',
            },
            {
              id: 93,
              title: 'child in child',
            },
            {
              id: 94,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 95,
      categoryName: 'Welding Safety Equipments',
      logo: '/icon6.svg',
      categoryInner: [
        {
          id: 96,
          title: 'protection child',
          childCategory: [
            {
              id: 97,
              title: 'child in child',
            },
            {
              id: 98,
              title: 'child in child',
            },
          ],
        },
        {
          id: 99,
          title: 'protection child',
          childCategory: [
            {
              id: 100,
              title: 'child in child',
            },
            {
              id: 101,
              title: 'child in child',
            },
            {
              id: 102,
              title: 'child in child',
            },
            {
              id: 103,
              title: 'child in child',
            },
          ],
        },
        {
          id: 104,
          title: 'protection child',
        },
        {
          id: 105,
          title: 'protection child',
          childCategory: [
            {
              id: 106,
              title: 'child in child',
            },
            {
              id: 107,
              title: 'child in child',
            },
          ],
        },
        {
          id: 108,
          title: 'protection child',
          childCategory: [
            {
              id: 109,
              title: 'child in child',
            },
            {
              id: 110,
              title: 'child in child',
            },
            {
              id: 111,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 112,
      categoryName: 'Fire Fighter & Emergency Equipment',
      logo: '/icon7.svg',
      categoryInner: [
        {
          id: 113,
          title: 'protection child',
          childCategory: [
            {
              id: 114,
              title: 'child in child',
            },
            {
              id: 114,
              title: 'child in child',
            },
          ],
        },
        {
          id: 115,
          title: 'protection child',
          childCategory: [
            {
              id: 116,
              title: 'child in child',
            },
            {
              id: 117,
              title: 'child in child',
            },
            {
              id: 118,
              title: 'child in child',
            },
            {
              id: 119,
              title: 'child in child',
            },
          ],
        },
        {
          id: 120,
          title: 'protection child',
        },
        {
          id: 121,
          title: 'protection child',
          childCategory: [
            {
              id: 122,
              title: 'child in child',
            },
            {
              id: 123,
              title: 'child in child',
            },
          ],
        },
        {
          id: 124,
          title: 'protection child',
          childCategory: [
            {
              id: 125,
              title: 'child in child',
            },
            {
              id: 126,
              title: 'child in child',
            },
            {
              id: 127,
              title: 'child in child',
            },
          ],
        },
      ],
    },
    {
      id: 128,
      categoryName: 'Road safety Equipment',
      logo: '/icon8.svg',
      categoryInner: [
        {
          id: 129,
          title: 'protection child',
          childCategory: [
            {
              id: 130,
              title: 'child in child',
            },
            {
              id: 131,
              title: 'child in child',
            },
          ],
        },
        {
          id: 132,
          title: 'protection child',
          childCategory: [
            {
              id: 133,
              title: 'child in child',
            },
            {
              id: 134,
              title: 'child in child',
            },
            {
              id: 135,
              title: 'child in child',
            },
            {
              id: 136,
              title: 'child in child',
            },
          ],
        },
        {
          id: 137,
          title: 'protection child',
        },
        {
          id: 138,
          title: 'protection child',
          childCategory: [
            {
              id: 139,
              title: 'child in child',
            },
            {
              id: 140,
              title: 'child in child',
            },
          ],
        },
        {
          id: 141,
          title: 'protection child',
          childCategory: [
            {
              id: 142,
              title: 'child in child',
            },
            {
              id: 143,
              title: 'child in child',
            },
            {
              id: 144,
              title: 'child in child',
            },
          ],
        },
      ],
    },
  ];

  const FooterLinkData: FooterLinkType[] = [
    {
      id: 1,
      mainTitle: translations['company'],
      links: [
        {
          id: 2,
          title: translations['about'],
          to: Paths.about[lang as keyof typeof Paths.about],
        },
        {
          id: 3,
          title: translations['blog'],
          to: Paths.blog[lang as keyof typeof Paths.blog],
        },
        {
          id: 4,
          title: translations['services'],
          to: Paths.services[lang as keyof typeof Paths.services],
        },
        {
          id: 5,
          title: translations['partners'],
          to: Paths.partners[lang as keyof typeof Paths.partners],
        },
        {
          id: 6,
          title: translations['contact'],
          to: Paths.contact[lang as keyof typeof Paths.contact],
        },
        {
          id: 7,
          title: translations['products'],
          to: Paths.products[lang as keyof typeof Paths.products],
        },
      ],
    },
    {
      id: 7,
      mainTitle: translations['support'],
      links: [
        {
          id: 10,
          title: translations['contact'],
          to: Paths.contact[lang as keyof typeof Paths.contact],
        },
        {
          id: 11,
          title: 'Support policy',
          to: '',
        },
      ],
    },
    // {
    //     id: 17,
    //     mainTitle: 'Contacts',
    //     links: [
    //         {
    //             id: 18,
    //             title: '(+994 ) 50 285 21 32',
    //             to: '/phone.svg',
    //             icon: '/phone.svg'
    //         },
    //         {
    //             id: 19,
    //             title: 'Nobel ave 15 Afiyaddin Calilov 26',
    //             to: '/location.svg',
    //             icon: '/location.svg',
    //         },
    //         {
    //             id: 20,
    //             title: 'sales@gsafety.az',
    //             to: '/email.svg',
    //             icon: '/email.svg',
    //         },
    //     ]
    // },
  ];

  return { HeaderLink, ProductCategoryLinks, FooterLinkData };
};
