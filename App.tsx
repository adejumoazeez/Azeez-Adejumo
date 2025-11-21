import React, { useState, useCallback } from 'react';
import { Page, Hospital } from './types';
import LandingPage from './screens/LandingPage';
import SearchResultsPage from './screens/SearchResultsPage';
import HospitalProfilePage from './screens/HospitalProfilePage';
import ReviewFlow from './screens/ReviewFlow';
import AdminDashboard from './screens/AdminDashboard';
import { mockHospitals } from './data/mockData';
import AboutPage from './screens/AboutPage';
import HowItWorksPage from './screens/HowItWorksPage';
import ContactPage from './screens/ContactPage';
import { ThemeProvider } from './contexts/ThemeContext';
import { FontProvider } from './contexts/FontContext';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Landing);
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(mockHospitals[0]);

  const navigate = useCallback((page: Page, hospital?: Hospital) => {
    setCurrentPage(page);
    if (hospital) {
      setSelectedHospital(hospital);
    }
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Landing:
        return <LandingPage onNavigate={navigate} />;
      case Page.SearchResults:
        return <SearchResultsPage onNavigate={navigate} />;
      case Page.HospitalProfile:
        if (selectedHospital) {
          return <HospitalProfilePage hospital={selectedHospital} onNavigate={navigate} />;
        }
        return <LandingPage onNavigate={navigate} />; // Fallback
      case Page.ReviewFlow:
        if (selectedHospital) {
          return <ReviewFlow hospital={selectedHospital} onNavigate={navigate} />;
        }
        return <LandingPage onNavigate={navigate} />; // Fallback
      case Page.AdminDashboard:
        return <AdminDashboard onNavigate={navigate} />;
      case Page.About:
        return <AboutPage onNavigate={navigate} />;
      case Page.HowItWorks:
        return <HowItWorksPage onNavigate={navigate} />;
      case Page.Contact:
        return <ContactPage onNavigate={navigate} />;
      default:
        return <LandingPage onNavigate={navigate} />;
    }
  };

  return (
    <FontProvider>
      <ThemeProvider>
        <div className="bg-background text-text-secondary min-h-screen font-sans">{renderPage()}</div>
      </ThemeProvider>
    </FontProvider>
  );
};

export default App;