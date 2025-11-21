import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-8 md:h-10' }) => {
  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <svg
        viewBox="0 0 240 40"
        className="h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2 20H20L25 10L35 30L45 15L50 20H60"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M65 25L72 32L85 15"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="95"
          y="28"
          fontFamily="Inter, Roboto, sans-serif"
          fontSize="24"
          fontWeight="bold"
          fill="currentColor"
        >
          CareScore
        </text>
      </svg>
    </div>
  );
};

export default Logo;