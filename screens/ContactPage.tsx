import React, { useState } from 'react';
import Header from '../components/Header';
import { NavigateFunction } from '../types';
import BackButton from '../components/BackButton';

const faqData = [
    {
        question: "Is my review really anonymous?",
        answer: "Yes, absolutely. We are committed to protecting your privacy. All reviews are submitted anonymously, and we do not collect or display any personally identifiable information."
    },
    {
        question: "How is the hospital's overall score calculated?",
        answer: "The overall score is a weighted average of all patient ratings submitted for that hospital. It provides a quick, at-a-glance measure of patient satisfaction."
    },
    {
        question: "Can hospitals pay to remove bad reviews?",
        answer: "No. CareScore is an independent platform. Hospitals cannot influence, alter, or remove patient reviews. Our goal is to provide transparent and unbiased information."
    },
    {
        question: "What if I can't find the hospital I want to review?",
        answer: "If you can't find a specific hospital, please use our contact form to let us know. We are constantly updating our database and appreciate your help in making it more complete."
    }
];

const FaqItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left py-4"
            >
                <span className="font-semibold text-gray-800">{question}</span>
                <svg className={`w-5 h-5 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {isOpen && (
                <div className="pb-4 text-gray-600">
                    <p>{answer}</p>
                </div>
            )}
        </div>
    );
};


const ContactPage: React.FC<{ onNavigate: NavigateFunction }> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header onNavigate={onNavigate} />
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-xl mx-auto">
          <BackButton className="mb-8" />
          <h1 className="text-4xl font-bold text-brand-primary text-center">Contact Us</h1>
          <p className="mt-4 text-lg text-gray-700 text-center">
            Have questions or feedback? We'd love to hear from you.
          </p>
          <form onSubmit={(e) => e.preventDefault()} className="mt-10 bg-white p-8 rounded-lg shadow-md space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input type="text" id="name" className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <input type="email" id="email" className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
              <textarea id="message" rows={5} className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-accent focus:border-brand-accent"></textarea>
            </div>
            <div>
              <button type="submit" className="w-full bg-brand-accent text-white font-bold py-3 px-6 rounded-lg hover:bg-brand-accent-hover transition-colors">
                Send Message
              </button>
            </div>
          </form>
        </div>
        
        <div className="max-w-xl mx-auto mt-16 md:mt-24">
          <h2 className="text-3xl font-bold text-gray-800 text-center">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-2">
            {faqData.map((faq, index) => (
              <FaqItem key={index} question={faq.question} answer={faq.answer} />
            ))}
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

export default ContactPage;
