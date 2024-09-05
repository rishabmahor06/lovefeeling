
import "./interest.scss";
import { TiMessages } from "react-icons/ti";
import { AiOutlineLike } from "react-icons/ai";
import { TbPhoneCalling } from "react-icons/tb";
import { TbUserSquareRounded } from "react-icons/tb";
const Interest = () => {
  const feature1 = [
    {
      title: "Like",

      images: <AiOutlineLike size={60}/>,
    },
    {
      title: "Message",

      
      images: <TiMessages size={60}/>,
    },
    {
      title: "Calling",

      images: <TbPhoneCalling size={60}/>,
    },
    {
      title: "Discover",

      
      images: <TbUserSquareRounded size={60}/>,
    },
  ];
  return (
    <section className="lg:min-h-[60vh] lg:px-32 px-5 lg:py-10 py-12 bg-red-200 ">
      <div className="text-white flex lg:flex-row md:min-h-[50vh] flex-col lg:justify-between items-center ">
        <div className="w-full  md:min-h-[40vh] lg:min-h-min lg:w-full ">
          <div>
            <div className="text-5xl lg:text-6xl ">
              <p className=" lg:py-3 m in-h-20 lg:min-h-fit font-climate text-[#F2358D] tracking-wider">
                Discover
              </p>
              <p className=" lg:text-4xl font-bold text-[#363636] mb-5 text-sm font-calibri">
                Shared Interests
              </p>
            </div>{" "}
          </div>
        </div>
        <div className="flexCenter lg:w-full">
          <div>
            <p>
                <img src="/heart.png" alt="heart" className="animation" loading="lazy"/>
            </p>
            <p className=" lg:text-lg text-gray-500 font-semibold  text-sm font-calibri">
              At LuvFling, we believe shared interests are the foundation of
              strong connections. The more interests you list on your profile,
              the easier it is for others to find you. Increase your chances of
              matching with someone who shares your passions and hobbies.
              Discover common ground and spark meaningful conversations from the
              start.
            </p>
          </div>{" "}
        </div>
      </div>
      <div className=" flex flex-wrap  items-center justify-center gap-5 lg:gap-10 pt-5 lg:mb-10">
        {feature1.map((item, i) => (
          <div
            key={i}
            className=" interest  relative w-[100vw] h-[35vh] md:w-[45%] lg:w-[20%]   "
          >
            <div className={`interest_content ${
        i % 2 === 0 ? "bg-[#f25344c7]" : "bg-[#F2358D]"
      } rounded-3xl custom-shadow p-4`}>
              <div
                className="flex justify-center items-center mt-4 md:my-4 w-[65%] lg:w-[80%] 
              "
              >
                {" "}
                <p className=" text-white  " >{item.images}</p>
              </div>
              <div className=" text-white font-semibold text-[25px] font-calibri ">
                {" "}
                {item.title}{" "}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Interest;
