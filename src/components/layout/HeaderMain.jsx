import React from 'react';
import { Search } from 'lucide-react';

const HeaderMain = () => {
  return (
    <div className="bg-white py-4 border-b">
      <div className="container mx-auto px-4 flex items-center justify-between gap-8">
        {/* Logo */}
        <div className="flex items-center gap-2 min-w-[200px]">
          <div className="bg-primary p-2 rounded-md">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-2xl font-black tracking-tighter text-black">SUPPRO</span>
            <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500">SUPPLEMENT STORE</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative">
          <div className="flex">
            <input
              type="text"
              placeholder="Enter your search key ..."
              className="w-full border-2 border-gray-100 border-r-0 px-4 py-2 focus:outline-none focus:border-primary transition-colors"
            />
            <button className="bg-primary hover:bg-yellow-500 text-black font-bold px-8 py-2 transition-colors">
              SEARCH
            </button>
          </div>
        </div>

        {/* Placeholder for spacing (since cart is removed) */}
        <div className="min-w-[100px] hidden md:block"></div>
      </div>
    </div>
  );
};

export default HeaderMain;
