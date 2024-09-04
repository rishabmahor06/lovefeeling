import React, { useState } from "react";
import { FaTelegramPlane } from "react-icons/fa";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="mx-auto rounded-lg lg:my-4 my-0 lg:w-[80%] w-[100%] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand and Button */}
          <div className="flex items-center space-x-4">
            <a href="/">
              <img src="/logo.png" alt="" className="w-[200px]" />{" "}
            </a>
          </div>

          {/* Centered Links */}
          <div className="hidden md:flex flex-grow justify-center space-x-4">
            <a
              href="/"
              className="text-black-600 font-bold hover:text-gray-800 px-3 py-2"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-black-600 font-bold hover:text-gray-800 px-3 py-2"
            >
              About
            </a>
            <a
              href="/services"
              className="text-black-600 font-bold hover:text-gray-800 px-3 py-2"
            >
              Services
            </a>
            <a
              href="/contact"
              className="text-black-600 font-bold hover:text-gray-800 px-3 py-2"
            >
              Contact
            </a>
          </div>

          <div className="btn lg:block hidden">
            <a
              href="javaScript:;"
              className="inline-flex gap-1 items-center justify-center bg-pink-200 text-black font-semibold rounded-full px-6 py-3  transition-all cursor-pointer hover:bg-[#f2534453]"
            >
              <span className="text-[#F25244]  ">Telegram</span>
              <FaTelegramPlane className="text-[#F25244] text-2xl" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className="bg-gray-200 inline-flex items-center justify-center p-2 rounded-md text-gray-800 hover:bg-gray-300 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a
              href="/"
              className="block text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md"
            >
              Home
            </a>
            <a
              href="/about"
              className="block text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md"
            >
              About
            </a>
            <a
              href="/services"
              className="block text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md"
            >
              Services
            </a>
            <a
              href="/contact"
              className="block text-gray-600 hover:bg-gray-100 px-3 py-2 rounded-md"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
