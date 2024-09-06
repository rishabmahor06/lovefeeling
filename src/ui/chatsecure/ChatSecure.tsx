import { FaTelegramPlane } from "react-icons/fa";

const ChatSecure = () => {
  return (
    <div className="relative grid lg:h-lvh w-full grid-cols-1 md:grid-cols-2 lg:px-32 bg-[#f6f7f9] overflow-hidden lg:pt-0 pt-10 ">
       <div className='absolute inset-0 h-full w-full'>
        <img src="/heartshape.webp" alt="heart background" className='w-full h-full object-cover shape1' />
      </div>
      <div className="flex h-full w-full items-center justify-center ">
        <img
          src="/securechat.png"
          alt="chatsecure"
        />
      </div>
      <div className="h-full w-full p-4 lg:px-10 lg:py-40 ">
        <div className="bg-red-200 p-8 rounded-xl">
          <p className="lg:mb-4 lg:text-5xl text-4xl font-semibold font-climate text-[#000] tracking-wider">
            Match
          </p>
          <p className=" lg:text-xl font-semibold font-calibri text-[#ec008c] mb-5 text-2xl ">
            and Chat Securely
          </p>
          <p className="text-black font-calibri font-bold mb-10">
            LuvFling ensures that you only connect with people you are genuinely
            interested in. When two users approve each other’s profiles, a MATCH
            is born! From that moment, you can start a private conversation and
            get to know each other better. Enjoy a safe and secure chat
            environment approved by both parties.
          </p>
          <a
            target="_blank"
            href="https://t.me/LuvflingsBot"
            className="inline-flex items-center justify-center gradientcss text-black font-semibold  px-4 py-3 uppercase transition-all cursor-pointer rounded-lg"
          >
            <span className="mr-2">
              <FaTelegramPlane className="h-4 w-4 text-white" />
            </span>
            <span className="text-white font-calibri">Start Dating</span>
          </a>
        </div>
      </div>
      <div className="chatsecure right-2 lg:block hidden">
        <img src="/balloon.webp" alt="balloon" loading="lazy" />
      </div>
      <div className="air-balloon-left one lg:block hidden">
        <img src="/balloon2.webp" alt="balloon" loading="lazy" />
      </div>
      <div className="air-balloon-left two lg:block hidden">
        <img src="/balloon2.webp" alt="balloon" loading="lazy" />
      </div>
    </div>
  );
};

export default ChatSecure;
