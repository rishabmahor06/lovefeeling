import React from "react";

const Navbar: React.FC = () => {
  // const [isOpen, setIsOpen] = useState(false);

  // const toggleMenu = () => {
  //   setIsOpen(!isOpen);
  // };

  return (
    <nav className="mx-auto my-0 lg:w-[100%] w-[100%] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand and Button */}
          <div className="flex logo items-center space-x-4 ">
            <a href="/">
              <img
                src="/logo.png"
                alt="logo"
                className="w-[200px] custom-logo"
                loading="lazy"
              />{" "}
            </a>
          </div>

          {/* 
          <div className="btn lg:block hidden">
            <a
              href="javaScript:;"
              className="inline-flex gap-1 items-center justify-center bg-pink-200 text-black font-semibold rounded-full px-6 py-3  transition-all cursor-pointer hover:bg-[#f2534453]"
            >
              <span className="text-[#F2358D]  ">Telegram</span>
              <FaTelegramPlane className="text-[#F2358D] text-2xl" />
            </a>
          </div> */}

          {/* Mobile Menu Button */}
          {/* <div className="-mr-2 flex md:hidden">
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
          </div> */}
        </div>
      </div>

      {/* Mobile Menu */}
      {/* {isOpen && (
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
      )} */}
    </nav>
  );
};

export default Navbar;
