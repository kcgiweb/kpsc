import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AdmissionsPopup from './components/AdmissionsPopup';
import { PopupProvider } from './context/PopupContext';

// Route-based code splitting for secondary pages
const AboutUs = lazy(() => import('./pages/AboutUs'));
const Philosophy = lazy(() => import('./pages/Philosophy'));
const VisionMission = lazy(() => import('./pages/VisionMission'));
const DirectorsSpeak = lazy(() => import('./pages/DirectorsSpeak'));
const PrincipalsMessage = lazy(() => import('./pages/PrincipalsMessage'));
const Faculty = lazy(() => import('./pages/Faculty'));
const WhyKps = lazy(() => import('./pages/WhyKps'));
const Campus = lazy(() => import('./pages/Campus'));
const Curriculum = lazy(() => import('./pages/Curriculum'));
const AcademicsOverview = lazy(() => import('./pages/AcademicsOverview'));
const Academics = lazy(() => import('./pages/Academics'));
const Assessment = lazy(() => import('./pages/Assessment'));
const Holidays = lazy(() => import('./pages/Holidays'));
const Library = lazy(() => import('./pages/Library'));
const InfrastructureOverview = lazy(() => import('./pages/InfrastructureOverview'));
const InfrastructureDetails = lazy(() => import('./pages/InfrastructureDetails'));
const LearningProgram = lazy(() => import('./pages/LearningProgram'));
const Transport = lazy(() => import('./pages/Transport'));
const Security = lazy(() => import('./pages/Security'));
const Wellness = lazy(() => import('./pages/Wellness'));
const Timings = lazy(() => import('./pages/Timings'));
const Conduct = lazy(() => import('./pages/Conduct'));
const Uniform = lazy(() => import('./pages/Uniform'));
const Kit = lazy(() => import('./pages/Kit'));
const School = lazy(() => import('./pages/School'));
const Media = lazy(() => import('./pages/Media'));
const Gallery = lazy(() => import('./pages/Gallery'));
const News = lazy(() => import('./pages/News'));
const Admissions = lazy(() => import('./pages/Admissions'));
const Process = lazy(() => import('./pages/Process'));
const Faqs = lazy(() => import('./pages/Faqs'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Awards = lazy(() => import('./pages/Awards'));
const Results = lazy(() => import('./pages/Results'));
const CoCurricular = lazy(() => import('./pages/CoCurricular'));
const Sports = lazy(() => import('./pages/Sports'));
const Careers = lazy(() => import('./pages/Careers'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const PrivacyPolicy = lazy(() => import('./pages/privacy-policy'));
const TermsOfService = lazy(() => import('./pages/terms-of-service'));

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
    <PopupProvider>
        <div className="flex flex-col min-h-screen font-sans">
          <ScrollToTop />
          <AdmissionsPopup />
          <Header />
          <div className="flex-grow">
            <Suspense fallback={<div className="min-h-[50vh] bg-white flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                
                {/* Dedicated Pages */}
                <Route path="/about" element={<AboutUs />} />
                <Route path="/about/us" element={<AboutUs />} />
                <Route path="/about/philosophy" element={<Philosophy />} />
                <Route path="/about/vision-mission" element={<VisionMission />} />
                <Route path="/about/directors-speak" element={<DirectorsSpeak />} />
                <Route path="/about/principals-message" element={<PrincipalsMessage />} />
                <Route path="/about/faculty" element={<Faculty />} />
                <Route path="/about/why-kps" element={<WhyKps />} />
                
                {/* Academics */}
                <Route path="/academics" element={<Academics />} />
                <Route path="/academics/overview" element={<AcademicsOverview />} />
                <Route path="/academics/curriculum" element={<Curriculum />} />
                <Route path="/academics/assessment" element={<Assessment />} />
                <Route path="/academics/holidays" element={<Holidays />} />
                <Route path="/academics/library" element={<Library />} />
                <Route path="/academics/results" element={<Results />} />
                <Route path="/academics/*" element={<NotFound />} />
                
                {/* Infrastructure */}
                <Route path="/infrastructure" element={<InfrastructureOverview />} />
                <Route path="/infrastructure/overview" element={<InfrastructureOverview />} />
                <Route path="/infrastructure/campus" element={<Campus />} />
                <Route path="/infrastructure/details" element={<InfrastructureDetails />} />
                <Route path="/infrastructure/lp" element={<LearningProgram />} />
                <Route path="/infrastructure/transport" element={<Transport />} />
                <Route path="/infrastructure/security" element={<Security />} />
                <Route path="/infrastructure/wellness" element={<Wellness />} />
                <Route path="/infrastructure/*" element={<NotFound />} />
                
                {/* School Section Routes */}
                <Route path="/school" element={<School />} />
                <Route path="/school/timings" element={<Timings />} />
                <Route path="/school/conduct" element={<Conduct />} />
                <Route path="/school/uniform" element={<Uniform />} />
                <Route path="/school/kit" element={<Kit />} />
                <Route path="/school/*" element={<NotFound />} />
                
                {/* Media Routes */}
                <Route path="/media" element={<Media />} />
                <Route path="/media/gallery" element={<Gallery />} />
                <Route path="/media/news" element={<News />} />
                <Route path="/media/*" element={<NotFound />} />
                
                {/* Admission Routes */}
                <Route path="/admissions" element={<Admissions />} />
                <Route path="/admissions/process" element={<Process />} />
                <Route path="/admissions/faqs" element={<Faqs />} />
                <Route path="/admissions/*" element={<NotFound />} />
                
                {/* Achievements Routes */}
                <Route path="/achievements" element={<Achievements />} />
                <Route path="/achievements/awards" element={<Awards />} />
                <Route path="/achievements/results" element={<Results />} />
                <Route path="/achievements/co-curricular" element={<CoCurricular />} />
                <Route path="/achievements/sports" element={<Sports />} />
                <Route path="/achievements/*" element={<NotFound />} />

                {/* Careers Route */}
                <Route path="/careers" element={<Careers />} />

                {/* Contact Route */}
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/terms" element={<TermsOfService />} />
                
                {/* Catch-all for flat navigation items */}
                <Route path="/campus" element={<Campus />} />
                <Route path="/curriculum" element={<Curriculum />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="/library" element={<Library />} />
                
                {/* 404 handler */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />
        </div>
    </PopupProvider>
  );
};

export default App;
