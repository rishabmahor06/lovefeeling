import React from "react";
import { FaTelegramPlane ,FaInstagram} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Footer: React.FC = () => {
  return (
    <div className="bg-black text-white relative py-8 lg:px-20 text-center">
      <div className="flex justify-center items-center mb-4">
        <div className="flex logo items-center space-x-4">
          <a href="/">
            <img
              src="/logo.png"
              alt="logo"
              className="w-[200px]"
              loading="lazy"
            />
          </a>
        </div>
       
      </div>
      <div className=" mb-6 lg:w-[90%] w-full mx-auto font-calibri lg:text-lg text-xl">
      Start Your <span className="text-[#F2358D] font-calibri"> LuvFlings </span>Journey Today!
      </div>
      <div className="mb-6 w-full mx-auto flex items-center justify-center social ">
         <a href="https://t.me/LuvflingsBot" className="mx-2 border border-white text-white text-xl w-10 flex justify-center items-center h-10 p-2 rounded-full " target='_blank'>
         <FaTelegramPlane  />
        </a>
        <a href="#" className="mx-2 text-white text-xl border border-white w-10 flex justify-center items-center h-10 p-2 rounded-full "  target='_blank'>
         <FaXTwitter  />
        </a>
        <a href="#" className="mx-2 text-white text-xl border border-white w-10 flex justify-center items-center h-10 p-2 rounded-full "  target='_blank'>
         <FaInstagram/>
        </a>
      
      </div>
      <div className="border-t border-gray-700 pt-4 mb-12 lg:mb-32 flex justify-between items-center flex-wrap px-20">
        <div className="text-gray-400 mb-4">
          © Copyright 2024 by <span className="text-[#F2358D]">LuvFlings</span> 
       
        </div>
        {/* <div>
          <a href="#" className="mx-4 text-white">
            Community
          </a>
          <a href="#" className="mx-4 text-white">
            Shop
          </a>
          <a href="#" className="mx-4 text-white">
            Help & Support
          </a>
        </div> */}
      </div>
      <div className="footer_img absolute w-full bottom-0 left-0">
        <img src="/bottom-footer-shape.webp" alt="" />
      </div>
    </div>
  );
};

export default Footer;
