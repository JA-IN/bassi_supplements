import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const navLinks = [
    { name: 'HOME', href: '#' },
    { name: 'SHOP', href: '#', hasDropdown: true },
    { name: 'PRODUCTS', href: '#', hasDropdown: true },
    { name: 'PAGES', href: '#', hasDropdown: true },
    { name: 'ABOUT US', href: '#' },
    { name: 'CONTACT US', href: '#' },
  ];

  return (
    <div className="bg-primary">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div className="flex items-center flex-1">
          {/* Shop By Categories Button */}
          <button className="flex items-center gap-3 bg-black/5 hover:bg-black/10 px-6 py-4 font-bold text-sm transition-colors border-r border-black/5">
            <Menu size={20} />
            SHOP BY CATEGORIES
            <ChevronDown size={16} />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center ml-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-4 text-sm font-bold hover:bg-black/5 transition-colors flex items-center gap-1"
              >
                {link.name}
                {link.hasDropdown && <ChevronDown size={14} className="opacity-60" />}
              </a>
            ))}
          </nav>
        </div>
       
      </div>
    </div>
  );
};

export default Navbar;
