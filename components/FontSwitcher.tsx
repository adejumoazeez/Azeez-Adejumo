import React, { useState, useRef, useEffect } from 'react';
import { useFont } from '../contexts/FontContext';

const FontSwitcher: React.FC = () => {
  const { fontFamily, setFontFamily, fonts } = useFont();
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);


  return (
    <div className="relative" ref={wrapperRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full text-gray-600 hover:bg-gray-200 hover:text-brand-primary transition-colors"
        aria-label="Select font family"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v12M11 5h- симптомы. 6M15 3h6M18 3v12" />
          <path d="M4 18h1m4 0h1m4 0h1m4 0h1" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white rounded-md shadow-lg py-1 z-50 border">
          {Object.entries(fonts).map(([key, fontOption]) => (
            <button
              key={key}
              onClick={() => {
                setFontFamily(key);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 ${fontFamily === key ? 'font-bold text-brand-primary' : ''}`}
            >
              <span style={{ fontFamily: fontOption.style }}>{fontOption.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default FontSwitcher;
