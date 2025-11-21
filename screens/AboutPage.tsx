import React from 'react';
import Header from '../components/Header';
import { NavigateFunction } from '../types';
import BackButton from '../components/BackButton';

interface AboutPageProps {
  onNavigate: NavigateFunction;
}

const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onNavigate={onNavigate} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <BackButton className="mb-8" />
          <div className="text-center">
            <h1 className="text-4xl font-bold text-brand-primary">About CareScore</h1>
            <p className="mt-6 text-lg text-gray-700">
              CareScore is dedicated to improving the healthcare system in Nigeria by bringing transparency to the patient experience. We believe that every patient deserves to have their voice heard and that shared experiences can drive meaningful change. Our platform empowers patients in Lagos to find, rate, and review hospitals, providing invaluable feedback to healthcare providers and helping others make informed decisions about their care.
            </p>
          </div>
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

export default AboutPage;
