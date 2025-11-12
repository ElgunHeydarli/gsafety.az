import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { RecoilRoot } from 'recoil';
import ScrollToTop from './ScrollToTop.tsx';
import './styles/responsive.scss';
import { ToastContainer, Zoom } from "react-toastify"
import { AuthProvider } from './context/AuthContext.tsx';
import { HelmetProvider } from "react-helmet-async"

const cl = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 60,
      refetchOnWindowFocus: false,
    },
  },
});

createRoot(document.getElementById('root')!).render(
  <RecoilRoot>
    <QueryClientProvider client={cl}>
      <BrowserRouter>
        <ScrollToTop>
          <AuthProvider>
            <HelmetProvider>
              <ToastContainer style={{ zIndex: 100000000 }} autoClose={2000} transition={Zoom} />
              <App />
            </HelmetProvider>
          </AuthProvider>
        </ScrollToTop>
      </BrowserRouter>
    </QueryClientProvider>
  </RecoilRoot>
)
