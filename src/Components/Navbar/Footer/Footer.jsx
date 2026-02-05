import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-white pt-12 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Main Content Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-10">
          {/* Left: Creative Hub IT Agency */}
          <div className="flex flex-col mb-6 lg:mb-0">
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-none">
                Creative Hub
              </h2>
            </div>
            <div className="mt-2 pl-1">
              <span className="text-sm font-bold text-blue-400 tracking-[0.2em] uppercase">
                IT Agency
              </span>
            </div>
          </div>

          {/* Right: Follow us Section */}
          <div className="flex flex-col items-center lg:items-end gap-2">
            <h3 className="text-lg font-medium tracking-wide text-gray-300 mb-1">Follow us:</h3>
            <div className="flex gap-3">
              {['Facebook', 'Twitter', 'Instagram', 'LinkedIn'].map((social) => (
                <a 
                  key={social} 
                  href={`#${social.toLowerCase()}`} 
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-all duration-300 text-xs text-gray-300"
                  aria-label={social}
                >
                  {social.charAt(0)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider Line - Exact like screenshot */}
        <div className="w-full h-[1px] bg-gray-700 mb-6"></div>

        {/* Bottom Section - Exact Text & Layout */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-3 text-sm">
          {/* Copyright - Exact Text */}
          <p className="text-gray-400 font-medium tracking-wide">
            Creative Hub IT Agency 2013. All Rights Reserved
          </p>

          {/* Links - Exact Text & Order */}
          <div className="flex gap-6 text-gray-300 font-medium">
            <Link 
              to="/terms" 
              className="hover:text-white transition-colors duration-200 tracking-wide"
            >
              Terms & Conditions
            </Link>
            <Link 
              to="/privacy" 
              className="hover:text-white transition-colors duration-200 tracking-wide"
            >
              Privacy
            </Link>
            <Link 
              to="/contact" 
              className="hover:text-white transition-colors duration-200 tracking-wide"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;