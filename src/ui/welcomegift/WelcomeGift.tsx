import { FaTelegramPlane } from "react-icons/fa";

const WelcomeGift = () => {
  const welcomeData = [
    {
      image: "/01.png",
      title: "Create a Profile",
      des: "Start by creating your profile to begin exploring LuvFling.",
    },
    {
      image: "/02.png",
      title: "Find Matches",
      des: "Browse through profiles and find your perfect matches.",
    },
    {
      image: "/03.png",
      title: "Start Dating",
      des: "  Unlock premium features and start sending virtual gifts.",
    },
  ];
  return (
    <section className="bg-red-100 py-10 lg:px-32 px-5">
      <div className="text-center mb-10">
        <p className="text-[#F2358D] font-bold font-calibri text-3xl lg:text-5xl  lg:mb-12 mb-5">
          Welcome Gift for{" "}
          <span className="text-[#000] font-bold font-climate tracking-widest">
            New Users
          </span>
        </p>
        <p className="lg:text-lg text-sm mb-12 font-calibri font-semibold">
          As a special welcome gift, new users receive{" "}
          <span className="text-[#F2358D] font-bold">100 coins </span> to explore
          LuvFling’s features. Use your coins to unlock premium functionalities,
          send gifts, and discover everything our platform has to offer. Start
          your LuvFling journey with an exciting boost!
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {welcomeData.map((item, i) => (
            <div className="gradientcss p-6 rounded-lg custom-shadow" key={i}>
              <div className="flex justify-center">
                <div className=" w-24 h-24 rounded-full flex items-center justify-center">
                  <img src={item.image} alt="Step 1" className="w-24" />
                </div>
              </div>
              <h3 className="text-2xl font-semibold mt-6 font-calibri text-[#fff] ">
                {item.title}
              </h3>
              <p className="mt-4 text-gray-200 font-calibri">{item.des}</p>
              <div className="pt-4">
              <a
            target="_blank"
            href="https://t.me/LuvflingsBot"
            className="inline-flex items-center justify-center border border-gray-300 text-black font-semibold  px-4 py-3  transition-all cursor-pointer rounded-lg"
          >
            <span className="mr-2">
              <FaTelegramPlane className="h-4 w-4 text-white" />
            </span>
            <span className="text-white font-calibri tracking-widest">Start Dating</span>
          </a>
          </div>
            </div>
          ))}
            
        </div>
      </div>
    </section>
  );
};

export default WelcomeGift;
