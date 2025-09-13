import React, { useState } from 'react';

const ResponsiveNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-xl font-bold">DataCenter Nav</div>
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        <div className={`md:flex md:items-center md:space-x-4 ${isOpen ? 'block' : 'hidden'} md:block`}>
          <a href="#home" className="block md:inline-block py-2 px-4 hover:bg-gray-700">Home</a>
          <a href="#about" className="block md:inline-block py-2 px-4 hover:bg-gray-700">About</a>
          <a href="#services" className="block md:inline-block py-2 px-4 hover:bg-gray-700">Services</a>
          <a href="#contact" className="block md:inline-block py-2 px-4 hover:bg-gray-700">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default ResponsiveNavbar;
