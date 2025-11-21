import React from 'react';
import Header from '../components/Header';
import { NavigateFunction } from '../types';
import BackButton from '../components/BackButton';

interface HowItWorksPageProps {
  onNavigate: NavigateFunction;
}

const Step: React.FC<{ number: number; title: string; children: React.ReactNode }> = ({ number, title, children }) => (
  <div className="flex">
    <div className="flex-shrink-0 mr-6">
      <div className="w-12 h-12 flex items-center justify-center bg-brand-secondary text-brand-primary-dark font-bold rounded-full text-xl">
        {number}
      </div>
    </div>
    <div>
      <h3 className="text-2xl font-semibold text-gray-800">{title}</h3>
      <p className="mt-2 text-gray-600">{children}</p>
    </div>
  </div>
);

const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-3xl mx-auto">
          <BackButton className="mb-8" />
          <h1 className="text-4xl font-bold text-brand-primary text-center">How It Works</h1>
          <p className="mt-4 text-lg text-gray-700 text-center">
            Contributing to a better healthcare system is simple. Follow these three easy steps.
          </p>
          <div className="mt-12 space-y-12">
            <Step number={1} title="Find Your Hospital">
              Use our search bar to easily find the hospital you visited in Lagos. You can search by name or location to quickly locate the correct facility.
            </Step>
            <Step number={2} title="Leave an Anonymous Review">
              Share your experience by completing our straightforward, multi-step questionnaire. Your review covers aspects like cleanliness, doctor communication, and wait times. All reviews are completely anonymous to protect your privacy.
            </Step>
            <Step number={3} title="Help Improve Healthcare">
              Your feedback is aggregated and shared to highlight areas of excellence and opportunities for improvement. By sharing, you help fellow patients make better choices and encourage hospitals to enhance their quality of care.
            </Step>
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

export default HowItWorksPage;
