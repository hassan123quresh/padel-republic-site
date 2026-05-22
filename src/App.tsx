import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import MerchPage from './pages/MerchPage';
import LocationPage from './pages/LocationPage';
import LoadingScreen from './components/LoadingScreen';
import { BookingProvider } from './context/BookingContext';
import { BookingModal } from './components/BookingModal';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  );
}

function AppRoutes() {
  const location = useLocation();

  return (
    <>
      <Navbar transparent={false} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <PageTransition>
                <HomePage />
              </PageTransition>
            }
          />
          <Route
            path="/merch"
            element={
              <PageTransition>
                <MerchPage />
              </PageTransition>
            }
          />
          <Route
            path="/location"
            element={
              <PageTransition>
                <LocationPage />
              </PageTransition>
            }
          />
        </Routes>
      </AnimatePresence>
    </>
  );
}

export default function App() {
  useSmoothScroll();
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window !== 'undefined') {
      const isMobile = window.innerWidth < 768;
      if (!isMobile) {
        (window as any).__loadingComplete = true;
        return false;
      }
      (window as any).__loadingComplete = false;
      return true;
    }
    return true;
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth >= 768) {
      (window as any).__loadingComplete = true;
      window.dispatchEvent(new Event('loading-complete'));
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    if (typeof window !== 'undefined') {
      (window as any).__loadingComplete = true;
      window.dispatchEvent(new Event('loading-complete'));
    }
  };

  return (
    <BrowserRouter>
      <BookingProvider>
        <AnimatePresence>
          {isLoading && (
            <LoadingScreen onComplete={handleLoadingComplete} />
          )}
        </AnimatePresence>
        <AppRoutes />
        <BookingModal />
      </BookingProvider>
    </BrowserRouter>
  );
}
