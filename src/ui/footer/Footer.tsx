import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faGoogle, faLinkedinIn, faTwitter, faSkype } from "@fortawesome/free-brands-svg-icons";

const Footer: React.FC = () => {
  return (
    <div className="bg-black text-white relative py-8 px-20 text-center">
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
        <span className="text-2xl text-pink-500">Fervor</span>
      </div>
      <div className="text-gray-400 mb-6 w-[90%] m-auto">
        This theme extends default WordPress profiles. Users can edit profile
        fields, upload photos, add favorites, view gifts, read messages, and
        edit privacy settings without even seeing.
      </div>
      <div className="mb-6">
        <a href="#" className="mx-2 text-white text-xl">
          <FontAwesomeIcon icon={faFacebookF} />
        </a>
        <a href="#" className="mx-2 text-white text-xl">
          <FontAwesomeIcon icon={faGoogle} />
        </a>
        <a href="#" className="mx-2 text-white text-xl">
          <FontAwesomeIcon icon={faLinkedinIn} />
        </a>
        <a href="#" className="mx-2 text-white text-xl">
          <FontAwesomeIcon icon={faTwitter} />
        </a>
        <a href="#" className="mx-2 text-white text-xl">
          <FontAwesomeIcon icon={faSkype} />
        </a>
      </div>
      <div className="border-t border-gray-700 pt-4 mb-32 flex justify-between items-center flex-wrap">
        <div className="text-gray-400 mb-4">
          © Copyright 2023 by <span className="text-pink-500">Fervor</span> -
          Design by Webstrot.
        </div>
        <div>
          <a href="#" className="mx-4 text-white">
            Community
          </a>
          <a href="#" className="mx-4 text-white">
            Shop
          </a>
          <a href="#" className="mx-4 text-white">
            Help & Support
          </a>
        </div>
      </div>
      <div className="footer_img absolute w-full bottom-0 left-0">
        <img src="/bottom-footer-shape.webp" alt="" />
      </div>
    </div>
  );
};

export default Footer;
