import React, { useState } from "react";

const CalculateLove: React.FC = () => {
  const [percentage, setPercentage] = useState<number | string>(0);

  const slowCountUp = (targetValue: number) => {
    let current = 0;
    const interval = setInterval(() => {
      if (current < targetValue) {
        current += 1;
        setPercentage(current);
      } else {
        clearInterval(interval);
      }
    }, 50); // Adjust this value to control the speed of the countdown
  };

  const calculateLove = () => {
    setPercentage(""); // Reset to blank before starting the countdown
    const result = Math.floor(Math.random() * 50) + 51; // Generates a random number between 51 and 100
    slowCountUp(result);
  };

  return (
    <div className="calculatelove relative overflow-hidden p-6 lg:p-[100px] lg:pt-[50px] bg-[#f6f7f9] w-full">
      {/* <div className="heart_shape">
        <img src="/heartshape.webp" alt="Heart Shape" />
      </div> */}
  <div className='absolute inset-0 h-full w-full'>
        <img src="/heartshape.webp" alt="heart background" className='w-full h-full object-cover shape1' />
      </div>
      <div className="love-calculater w-full float-left mt-16 text-center">
        <div className="love-result relative w-full h-full">
          <svg
            className="circle hidden lg:block mx-auto"
            xmlns="http://www.w3.org/2000/svg"
            width="620"
            height="300"
          >
            <defs>
              <linearGradient id="linearColors1">
                <stop offset="0%" stopColor="#fa2456"></stop>
                <stop offset="100%" stopColor="#fa2456"></stop>
              </linearGradient>
            </defs>
            <circle
              className="circle__path"
              cy="300"
              cx="310"
              r="300"
              stroke="url(#linearColors1)"
            ></circle>
          </svg>
          <img
            src="/heart-img.webp"
            alt="heart-img"
            className="img-fluid block lg:hidden m-auto mt-2 w-[200px] mb-4"
          />
          <h2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 text-white  -translate-y-1/2 text-center text-[50px] lg:text-[92px] font-semibold lg:text-transparent bg-clip-text bg-gradient-to-r from-[#fa2456] to-[#fd735a]">
            {percentage}%
          </h2>
        </div>

        <div className="love-calculater-box w-full float-left px-4 py-8 lg:p-10 calculate_love-bg shadow-lg mb-16 rounded-lg lg:rounded-[100px]">
          <div className="enter-name relative w-full lg:w-1/2 lg:float-left">
            <label
              htmlFor="nameInput1"
              className="block text-left lg:text-center pl-4 lg:pl-0 mb-4 text-sm text-[#F2358D] font-bold"
            >
              Your Name
            </label>
            <input
              type="text"
              id="nameInput1"
              placeholder="Full Name"
              required
              className="w-full lg:w-[210px] h-12 pl-7 border-2 overflow-hidden border-[#F2358D] bg-white rounded-full outline-none"
            />
            <div className="custom-dashed-right absolute top-[-40px] right-[7.5px]"></div>
          </div>

          <div className="enter-name my-4 lg:mt-0 relative w-full lg:w-1/2 lg:float-left">
            <label
              htmlFor="nameInput2"
              className="block pl-4 lg:text-center lg:pl-0 text-left mb-4 text-sm text-[#F2358D] font-bold"
            >
              Your Crush
            </label>
            <input
              type="text"
              id="nameInput2"
              placeholder="Crush Name"
              required
              className="w-full  lg:w-[210px] h-12 pl-7 border-2 overflow-hidden border-[#F2358D] bg-white rounded-full outline-none"
            />
            <div className="custom-dashed-left absolute top-[-40px] left-[7.5px]"></div>
          </div>

          <div className="calculat-love w-full float-left mt-4">
            <button
              className="main-btn cursor-pointer inline-block w-full lg:w-[200px] h-12 text-center rounded-full bg-gradient-to-r from-[#fa2456] to-[#fd735a] text-white"
              onClick={calculateLove}
            >
              Calculate love
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalculateLove;
