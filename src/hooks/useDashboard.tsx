import Favorites from '../pages/dashboard/uitils/components/Favorites';
import Orders from '../pages/dashboard/uitils/components/Orders';
import PersonalInformation from '../pages/dashboard/uitils/components/PersonalInformation';
import { useTranslates } from './useTranslations';

export interface DashNav {
  id: number;
  title: string;
  route: string;
  component: React.JSX.Element;
  icon: string;
}

export const useDashboard = () => {
  const { translations } = useTranslates();
  const DashboardLinks: DashNav[] = [
    {
      id: 1,
      title: translations['personal_information'],
      component: <PersonalInformation />,
      route: 'personal-information',
      icon: '/iconamoon_profile-circle-duotone.svg',
    },
    {
      id: 2,
      title: translations['favorites'],
      component: <Favorites />,
      route: 'my-favorites',
      icon: '/mdi_heart-outline.svg',
    },
    {
      id: 3,
      title: translations['orders'],
      component: <Orders />,
      route: 'my-orders',
      icon: '/mdi_basket.svg',
    },
  ];

  return {
    DashboardLinks,
  };
};
