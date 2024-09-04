import { IoHeartCircleSharp } from "react-icons/io5";
const Hero = () => {
  return (
    <section className="lg:min-h-lvh lg:px-32 px-5 lg:py-0 py-32 ">
      <div className="text-white flex lg:flex-row md:min-h-[80vh] flex-col lg:justify-between items-center pt-4 lg:h-lvh">
        <div className="w-full  md:min-h-[40vh] lg:min-h-min lg:w-full">
          <div>
            <div className="text-5xl lg:text-8xl ">
              <p className=" lg:py-3 m in-h-20 lg:min-h-fit font-climate text-[#363636] tracking-wider">
                Join the{" "}
              </p>
              <p className="mb-4 lg:mb-5 lg:text-5xl font-semibold font-climate text-[#F25244] tracking-wider">
                World's
              </p>
              <p className=" lg:text-lg font-semibold text-gray-500 mb-5 text-sm ">
                Largest Network of Singles!
              </p>
            </div>{" "}
            <a
              href="javaScript:;"
              className="inline-flex items-center justify-center bg-pink-200 text-black font-semibold rounded-full px-6 py-3 uppercase transition-all cursor-pointer hover:bg-[#f2534453]"
            >
              <span className="mr-2">
                <IoHeartCircleSharp className="h-6 w-6 text-[#F25244] md:h-8 md:w-8 lg:h-10 lg:w-10" />
              </span>
              <span className="text-[#F25244]">Start Dating on Telegram</span>
            </a>
          </div>
        </div>
        <div className="flexCenter h-[500px]  lg:w-full ">
          <img
            className="lg:h-[500px] max-h-full max-w-full object-contain"
            src="/header_image.png"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
