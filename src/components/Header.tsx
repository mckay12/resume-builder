
import React, { useState } from 'react';

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-gray-600 hover:text-blue-600 transition-colors duration-300">
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600">
            ResuMate
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <NavLink href="#faq">FAQs</NavLink>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <button className="px-5 py-2 text-blue-600 font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-300">
              Login
            </button>
            <button className="px-5 py-2 bg-sky-100 text-blue-600 font-semibold rounded-lg hover:bg-sky-200 transition-colors duration-300">
              Sign Up
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden mt-4 space-y-4">
            <NavLink href="#features">Features</NavLink>
            <NavLink href="#pricing">Pricing</NavLink>
            <NavLink href="#faq">FAQs</NavLink>
            <div className="flex flex-col space-y-2 pt-4 border-t">
              <button className="px-5 py-2 text-blue-600 font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors duration-300">
                Login
              </button>
              <button className="px-5 py-2 bg-sky-100 text-blue-600 font-semibold rounded-lg hover:bg-sky-200 transition-colors duration-300">
                Sign Up
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
