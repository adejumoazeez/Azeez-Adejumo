import React, { useState } from 'react';
import Logo from './Logo';
import { Page, NavigateFunction } from '../types';

interface HeaderProps {
  onNavigate: NavigateFunction;
}

const NavLink: React.FC<{ children: React.ReactNode; onClick: () => void }> = ({ children, onClick }) => (
  <button onClick={onClick} className="text-text-secondary hover:text-brand-primary font-medium transition-colors duration-200">
    {children}
  </button>
);

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex-shrink-0">
            <button onClick={() => onNavigate(Page.Landing)} className="text-brand-primary">
              <Logo />
            </button>
          </div>
          <div className="hidden md:flex md:items-center md:space-x-4">
            <nav className="flex items-center space-x-8">
                <NavLink onClick={() => onNavigate(Page.Landing)}>Home</NavLink>
                <NavLink onClick={() => onNavigate(Page.About)}>About</NavLink>
                <NavLink onClick={() => onNavigate(Page.HowItWorks)}>How it Works</NavLink>
                <NavLink onClick={() => onNavigate(Page.Contact)}>Contact</NavLink>
                <NavLink onClick={() => onNavigate(Page.AdminDashboard)}>Admin</NavLink>
            </nav>
          </div>
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-brand-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-accent"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isMenuOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button onClick={() => { onNavigate(Page.Landing); setIsMenuOpen(false); }} className="text-gray-700 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left">Home</button>
            <button onClick={() => { onNavigate(Page.About); setIsMenuOpen(false); }} className="text-gray-700 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left">About</button>
            <button onClick={() => { onNavigate(Page.HowItWorks); setIsMenuOpen(false); }} className="text-gray-700 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left">How it Works</button>
            <button onClick={() => { onNavigate(Page.Contact); setIsMenuOpen(false); }} className="text-gray-700 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left">Contact</button>
            <button onClick={() => { onNavigate(Page.AdminDashboard); setIsMenuOpen(false); }} className="text-gray-700 hover:bg-gray-100 hover:text-brand-primary block px-3 py-2 rounded-md text-base font-medium w-full text-left">Admin Dashboard</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;