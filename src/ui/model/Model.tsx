
import React from 'react';
import Modal from 'react-modal';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  videoUrl: string;
}

Modal.setAppElement('#root');

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videoUrl }) => {
  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="flex items-center justify-center p-4 "
      overlayClassName="fixed inset-0 bg-black bg-opacity-50 z-10  pt-40 "
    >
      <div className="relative rounded-lg w-full max-w-3xl  ">
        <button
          className="absolute -top-20 right-0 text-white hover:text-[#F25244] p-2  "
          onClick={onClose}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            className="w-10 h-10"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
        <div className="relative w-full lg:h-96 h-64 ">
          <iframe
            className="absolute top-0 left-0 w-full h-full rounded-lg "
            src={videoUrl}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </Modal>
  );
};

export default VideoModal;
