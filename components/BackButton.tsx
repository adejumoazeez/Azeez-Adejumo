import React from 'react';

const BackButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <button
      onClick={() => window.history.back()}
      className={`flex items-center text-sm font-semibold text-gray-600 hover:text-brand-primary transition-colors duration-200 ${className}`}
      aria-label="Go back to the previous page"
    >
      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
      </svg>
      Back
    </button>
  );
};

export default BackButton;
