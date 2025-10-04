import React from 'react';
import Link from 'next/link';

interface CTAProps {
  heading: string;
  description: string;
  buttonText?: string;
  buttonAction?: () => void;
  className?: string;
}

export default function CTA({ 
  heading, 
  description, 
  buttonText = "Get Started",
  buttonAction,
  className = ""
}: CTAProps) {
  const isDarkBackground = className.includes('text-white');
  
  return (
    <div className={`text-center ${className}`}>
      <div className={`${isDarkBackground ? 'bg-transparent' : 'bg-white rounded-lg sm:rounded-xl lg:rounded-2xl shadow-lg border border-gray-100'} p-4 sm:p-6 lg:p-8`}>
        <h3 className={`text-lg sm:text-xl lg:text-2xl font-bold ${isDarkBackground ? 'text-white' : 'text-gray-900'} mb-2 sm:mb-3 lg:mb-4 leading-tight`}>
          {heading}
        </h3>
        <p className={`text-xs sm:text-sm lg:text-base ${isDarkBackground ? 'text-white/90' : 'text-gray-600'} mb-3 sm:mb-4 lg:mb-6 max-w-2xl mx-auto px-4`}>
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
          <button 
            onClick={buttonAction}
            className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 font-semibold rounded-full transition-colors duration-200 text-xs sm:text-sm lg:text-base ${
              isDarkBackground 
                ? 'bg-white text-[#7ED957] hover:bg-gray-50' 
                : 'bg-[#7ED957] text-white hover:bg-green-700'
            }`}
          >
            {buttonText}
          </button>
          <Link 
            href="/science"
            className={`px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 lg:py-3 font-semibold rounded-full transition-colors duration-200 text-xs sm:text-sm lg:text-base ${
              isDarkBackground 
                ? 'bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#7ED957]' 
                : 'bg-transparent border-2 border-[#7ED957] text-[#7ED957] hover:bg-[#7ED957] hover:text-white'
            }`}
          >
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
}
