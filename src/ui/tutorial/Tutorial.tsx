import { useState } from "react";

import VideoModal from "../model/Model";

const Tutorial = () => {
  const [isModalOpen, setModalOpen] = useState<boolean>(false);
  const openModal = () => {
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };
  return (
    <div className="relative lg:h-lvh flex flex-col md:flex-row items-center justify-center p-4 md:p-16 bg-white lg:px-32 overflow-hidden">
      <div className="relative w-full md:w-1/2 h-96 md:h-full">
        <img
          src="https://templatekit.jegtheme.com/datera/wp-content/uploads/sites/169/2021/09/couple-on-a-date-e1632730771374.jpg"
          alt="Couple"
          className="w-full h-full object-cover rounded-lg"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            className="w-16 h-16 bg-[#fa2456] text-white rounded-full flex items-center justify-center"
            onClick={openModal}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              className="w-8 h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M14.752 11.168l-4.752 3.072v-6.144l4.752 3.072z"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="w-full md:w-1/2 mt-8 md:mt-0 lg:-ml-20 bg-[#eb5175b9] shadow-lg rounded-lg p-10 z-10 h-72">
        <h2 className="text-2xl md:text-3xl font-bold font-calibri mt-4 text-white uppercase">
          Get Started in Minutes
        </h2>
        <p className="text-black mt-4 font-bold font-calibri">
          Watch our comprehensive tutorial video and learn how to get started
          with LuvFling in just a few simple steps. From creating your profile
          to finding matches and starting conversations, our video guide has you
          covered.
        </p>
      </div>
      <div className="air-balloon one right-2 lg:block hidden">
			<img src="/balloon.webp" alt="balloon" loading="lazy"/>
		</div>
    <div className="air-balloon two lg:block hidden">
			<img src="/balloon.webp" alt="balloon" loading="lazy"/>
		</div>
    <div className="air-balloon three lg:block hidden">
			<img src="/balloon.webp" alt="balloon" loading="lazy"/>
		</div>
    <div className="air-balloon-left one lg:block hidden">
			<img src="/balloon.webp" alt="balloon" loading="lazy"/>
		</div>
    <div className="air-balloon-left two lg:block hidden">
			<img src="/balloon.webp" alt="balloon"loading="lazy" />
		</div>
      <VideoModal
        isOpen={isModalOpen}
        onClose={closeModal}
        videoUrl="https://www.youtube.com/embed/MLpWrANjFbI?si=WPcpksNs3ypOEtgD"
      />
    </div>
  );
};

export default Tutorial;
