import React from 'react';
import Header from '../components/Header';
import HospitalCard from '../components/HospitalCard';
import { Page, Hospital, NavigateFunction } from '../types';
import { mockHospitals } from '../data/mockData';
import BackButton from '../components/BackButton';

interface SearchResultsPageProps {
  onNavigate: NavigateFunction;
}

const SearchResultsPage: React.FC<SearchResultsPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onNavigate={onNavigate} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="max-w-3xl mx-auto mb-8">
          <BackButton className="mb-6" />
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 text-center mb-4">Search Results</h1>
          <form className="relative">
             <input
              type="search"
              placeholder="Find a hospital by name or area..."
              defaultValue="Lagos"
              className="w-full px-5 py-3 text-base text-gray-800 bg-white border-2 border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-shadow"
            />
            <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 bg-brand-accent text-white font-bold py-1.5 px-5 rounded-full hover:bg-brand-accent-hover transition-colors">
              Search
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {mockHospitals.map((hospital) => (
            <HospitalCard
              key={hospital.id}
              hospital={hospital}
              onClick={() => onNavigate(Page.HospitalProfile, hospital)}
            />
          ))}
        </div>
      </main>
       <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} CareScore. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default SearchResultsPage;
