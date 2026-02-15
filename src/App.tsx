import { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion, domAnimation } from "framer-motion"
import Header from './components/Header';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import SmoothScroll from './components/SmoothScroll';

const Home = lazy(() => import('./pages/Home'));
const CandidateSignup = lazy(() => import('./pages/CandidateSignup'));
const CompanySignup = lazy(() => import('./pages/CompanySignup'));
import { useEffect } from 'react';



// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};


const App: React.FC = () => {
  return (
    <Router>
      <LazyMotion features={domAnimation}>
        <ScrollToTop />
        <SmoothScroll />
        <div className="min-h-screen bg-brand-beige font-sans text-brand-black selection:bg-brand-yellow selection:text-black relative">
          <BackgroundEffects />
          <div className="relative z-10">
            <Header />
            <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/candidate-signup" element={<CandidateSignup />} />
                <Route path="/company-signup" element={<CompanySignup />} />
              </Routes>
            </Suspense>
            <Footer />
          </div>
        </div>
      </LazyMotion>
    </Router>
  );
};

export default App;
