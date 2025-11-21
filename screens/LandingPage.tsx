import React from 'react';
import Header from '../components/Header';
import { Page, NavigateFunction } from '../types';
import HospitalPerformanceAnalytics from '../components/HospitalPerformanceAnalytics';

interface LandingPageProps {
  onNavigate: NavigateFunction;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onNavigate={onNavigate} />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="bg-brand-secondary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center py-20 md:py-32">
            <h1 className="text-4xl md:text-6xl font-extrabold text-brand-primary tracking-tight">
              Find & Rate Hospitals in Lagos.
            </h1>
            <p className="mt-4 md:mt-6 max-w-2xl mx-auto text-lg md:text-xl text-gray-700">
              Your experience matters. Help us improve healthcare in Nigeria, one review at a time.
            </p>
            <div className="mt-8 md:mt-12 max-w-2xl mx-auto">
              <form onSubmit={(e) => { e.preventDefault(); onNavigate(Page.SearchResults); }} className="relative">
                <input
                  type="search"
                  placeholder="Find a hospital by name or area..."
                  className="w-full px-6 py-4 text-lg text-gray-800 bg-white border-2 border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-shadow"
                />
                <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-accent text-white font-bold py-2.5 px-6 rounded-full hover:bg-brand-accent-hover transition-colors">
                  Search
                </button>
              </form>
              <button
                onClick={() => onNavigate(Page.SearchResults)}
                className="mt-4 text-brand-accent font-semibold hover:underline"
              >
                Or, Leave a Review
              </button>
            </div>
          </div>
        </div>

        <HospitalPerformanceAnalytics />

        {/* Mission Section */}
        <div className="py-16 md:py-24 bg-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
             <h2 className="text-3xl font-bold text-gray-800">Our Mission</h2>
             <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-600">
                CareScore is dedicated to creating a transparent and patient-centric healthcare system in Nigeria. By providing a platform for real user experiences, we empower patients and provide valuable feedback to hospitals, driving improvements in care quality for everyone.
             </p>
          </div>
        </div>
      </main>
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} CareScore. All rights reserved.</p>
          <p className="mt-2 text-sm">Improving healthcare together.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;