import { IoHeartCircleSharp } from "react-icons/io5";
import { FaTelegramPlane } from "react-icons/fa";
const Hero = () => {
  return (
    <section className="lg:h-lvh h-[90vh]  lg:px-32 px-5 py-10  ">
      <div className="text-white flex  lg:flex-row md:min-h-[80vh] flex-col lg:justify-between items-center pt-4  ">
        <div className="w-full  md:min-h-[40vh] lg:min-h-min lg:w-full">
          <div>
            <div className="text-5xl lg:text-8xl ">
              <p className=" lg:py-3 m in-h-20 lg:min-h-fit font-climate text-white tracking-wider">
                Join the{" "}
              </p>
              <p className="mb-4 lg:mb-5 lg:text-5xl font-semibold font-climate text-[#000] tracking-wider">
                World's
              </p>
              <p className=" lg:text-lg font-semibold font-calibri text-gray-300 mb-5 text-sm ">
                Largest Network of Singles!
              </p>
            </div>{" "}
            <a
                  target='_blank'
              href="https://t.me/LuvflingsBot"
              className="inline-flex items-center justify-center bg-pink-200 text-black font-semibold rounded-full px-6 py-3 uppercase transition-all cursor-pointer"
            >
              <span className="mr-2">
                <IoHeartCircleSharp className="h-6 w-6 text-[#F2358D] hover:text-white md:h-8 md:w-8 lg:h-10 lg:w-10" />
              </span>
              <span className="text-[#F2358D] font-calibri">Start Dating on Telegram</span>
            </a>
          </div>
        </div>
        <div className="flexCenter h-[400px] lg:h-[500px] lg:w-full  ">
        <img src="/heart.png" alt="heart" className="animation lg:block hidden" loading="lazy" />
        <img src="/textmessage.png" alt="textmessage" className="animation top-60 lg:right-[700px] lg:block hidden absolute"  loading="lazy"/>
        <img src="/message.png" alt="message" className="animation lg:top-40 lg:right-96 absolute right-4 top-80"loading="lazy" />
        <img src="/waiting.png" alt="waiting" className=" animation top-[8rem] right-10 absolute lg:block hidden" loading="lazy"/>
        <img src="/cloud.png" alt="cloud" className="animation top-20 right-2 absolute lg:block hidden" loading="lazy"/>
        <FaTelegramPlane className=" top-56 left-40 absolute text-[#fff] lg:block hidden " size={60}/>
          <img
            className=" max-w-full object-cover"
            src="/header_image.png"
            alt='header'
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
