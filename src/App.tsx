import React from 'react'
import { Route, Routes, useMatch } from 'react-router-dom'
import Home from './pages/home/Home'
import './styles/global.scss';
import TopHeader from './components/topheader/TopHeader';
import Footer from './components/footer/Footer';
import About from './pages/about/About';
import ServicesPage from './pages/services/ServicesPage';
import PartnerPage from './pages/partners/PartnersPage';
import Blog from './pages/blog/Blog';
import Contact from './pages/contact/Contact';
import Product from './pages/productpage/Product';
import ProductInner from './pages/productpage/uitils/ProductInner';
import SignIn from './components/login/SignIn';
import Register from './components/login/Register';
import { useRecoilValue, useSetRecoilState } from 'recoil';
import { ProductsDropdownMenuState, SelectedLanguageState } from './context/Atom';
import { Paths } from './context/Paths';
import { useMobileSize } from './hooks/useMobileSize';
import MobileTopHeader from './mobile/MobileTopHeader';
import MobileHeader from './mobile/MobileHeader';
import Favorites from './pages/favorites/Favorites';
import BlogInner from './pages/blog/uitils/BlogInner';
import { NoneSelectModal } from './ui/NoneSelectModal';
import { NoneSelectModalState } from './ui/ProductCard';
import useGetRequest from './api/customRequest';
import { ProductInterface } from './api/types';
import ProtectedRoute from './context/ProtectedRoute';
import DashboardPage from './pages/dashboard/DashboardPage';
import { useTranslates } from './hooks/useTranslations';
import { Loader } from './ui/Loader';
import { useSeo } from './hooks/useSeo';
import CartPage from './pages/cart/CartPage';
import InnerService from './pages/services/InnerService';
import Campaigns from './pages/campaigns/Campaigns';

const App: React.FC = () => {
  const lang = useRecoilValue(SelectedLanguageState);
  const { isLoading } = useTranslates();
  const { innerData } = useGetRequest<{ products: ProductInterface[], }>('products', 'product_data_key');
  const { isMobile } = useMobileSize();

  //custom defination for roots
  const isAbout = useMatch(Paths.about[lang as keyof typeof Paths.about]);
  const isServices = useMatch(Paths.services[lang as keyof typeof Paths.services]);
  const isPartners = useMatch(Paths.partners[lang as keyof typeof Paths.partners]);
  const isBlog = useMatch(Paths.blog[lang as keyof typeof Paths.blog]);
  const isContact = useMatch(Paths.contact[lang as keyof typeof Paths.contact]);

  // if scroll > 20 or 50 let close the dropdown
  const setDropdown = useSetRecoilState(ProductsDropdownMenuState);
  const handleScrolling = () => {
    if (window.scrollY >= 20) {
      setDropdown(false);
    }
  }

  React.useEffect(() => {
    window.addEventListener('scroll', handleScrolling);
    return () => window.removeEventListener('scroll', handleScrolling);
  }, []);

  // open none select modal for select size color product
  const openModal = useRecoilValue(NoneSelectModalState);
  const data = innerData?.products ?? [];
  const prod = data?.find((p: ProductInterface) => {
    return openModal === p?.id;
  });

  const divRef = React.useRef<HTMLDivElement | null>(null);

  const outsideClick = (e: MouseEvent) => {
    if (divRef.current && !divRef.current?.contains(e.target as Node)) {
      divRef.current.classList?.add('warn');
      setTimeout(() => {
        divRef.current?.classList.remove('warn');
      }, 1000);
    }
  }

  React.useEffect(() => {
    document.addEventListener('mousedown', outsideClick);
    return () => document.removeEventListener('mousedown', outsideClick);
  }, []);

  const { dataLoading: SeoLoading, HelmetCustom } = useSeo('home');


  if (isLoading || SeoLoading) {
    return <Loader />
  }

  return (
    <div className='app'>
      <HelmetCustom />
      <div className={`overlaymodal ${prod ? "active" : ""}`}>
        <NoneSelectModal divRef={divRef} />
      </div>
      {isMobile ? (
        <MobileTopHeader />
      ) : (
        <TopHeader />
      )}
      {isMobile && <MobileHeader />}
      <Routes>
        {Object.values(Paths.homepage)?.map((path: string) => (
          <Route path={path} key={path} element={<Home />} />
        ))}
        {Object.values(Paths.about)?.map((path: string) => (
          <Route path={path} key={path} element={<About />} />
        ))}
        {Object.values(Paths.services)?.map((path: string) => (
          <Route path={path} key={path} element={<ServicesPage />} />
        ))}
        {Object.values(Paths.partners)?.map((path: string) => (
          <Route path={path} key={path} element={<PartnerPage />} />
        ))}
        {Object.values(Paths.blog)?.map((path: string) => (
          <Route path={path} key={path} element={<Blog />} />
        ))}
        {Object.values(Paths.contact)?.map((path: string) => (
          <Route path={path} key={path} element={<Contact />} />
        ))}
        {Object.values(Paths.products)?.map((path: string) => (
          <Route path={path} key={path} element={<Product />} />
        ))}
        {Object.values(Paths.campaign)?.map((path: string) => (
          <Route path={path} key={path} element={<Campaigns />} />
        ))}
        {Object.values(Paths.favorites)?.map((path: string) => (
          <Route path={path} key={path} element={<Favorites />} />
        ))}
        {Object.values(Paths.cart)?.map((path: string) => (
          <Route path={path} key={path} element={<CartPage />} />
        ))}
        <Route path='/products/:lang/:slug' element={<ProductInner />} />
        <Route path='/blog/:lang/:slug' element={<BlogInner />} />
        <Route path='/service/:lang/:slug' element={<InnerService />} />
        <Route path='/sign-in' element={<SignIn />} />
        <Route path='/create-account' element={<Register />} />
        <Route path='/dashboard/*' element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        } />
      </Routes>
      <Footer specialMargin={isAbout || isServices || isPartners || isBlog || isContact ? '0' : ''} />
    </div>
  )
}

export default App


