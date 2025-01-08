import React from 'react';
import { useSelector } from 'react-redux';



const NavRedux = () => {
const amount= useSelector(state => state.amount)
const cartamount= useSelector(state => state.cartamount)
  return (
    <nav className="bg-white shadow-md fixed top-0 w-full z-50">
      
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
      <a  className="text-gray-700 hover:text-gray-900 transition">
        Bank
          </a>
          
        <div className="hidden md:flex items-center space-x-6">
          <a href="#home" className="text-gray-700 hover:text-gray-900 transition">
            Home
          </a>
          <a href="#about" className="text-gray-700 hover:text-gray-900 transition">
            About
          </a>
        </div>
      {/* Search and Buttons */}
        <div className="flex items-center space-x-4">
          <button disabled={true} className="hidden md:block px-4 py-2 bg-green-500 text-white rounded-full">
          your balance :{amount}
          </button>
          <button disabled={true} className="hidden md:block px-4 py-2 bg-blue-500 text-white rounded-full">
          Cart:{cartamount}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default NavRedux;
