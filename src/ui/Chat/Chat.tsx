import React from "react";
import { FaLocationDot } from "react-icons/fa6";

const Chat: React.FC = () => {
  const cities = [
    {
      name: "London, UK",
      img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/02.jpg",
      icon: "🌍",
    },
    {
      name: "Barcelona, Spain",
      img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/03.jpg",
      icon: "🏰",
    },
    // {
    //   name: "Taj Mahal, India",
    //   img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/04.jpg",
    //   icon: "🏛️",
    // },
    // {
    //   name: "Burj Al Arab, Dubai",
    //   img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/05.jpg",
    //   icon: "🏙️",
    // },
    // {
    //   name: "Paris, France",
    //   img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/06.jpg",
    //   icon: "🗼",
    // },
  ];

  const seccities = [
  
    {
      name: "Taj Mahal, India",
      img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/04.jpg",
      icon: "🏛️",
    },
    {
      name: "Burj Al Arab, Dubai",
      img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/05.jpg",
      icon: "🏙️",
    },
    {
      name: "Paris, France",
      img: "https://demos.codexcoder.com/themeforest/html/ollya/assets/images/meet/06.jpg",
      icon: "🗼",
    },
  ];

  return (
    <section className=" bg-white py-12">
      <div className="container justify-between flex   mx-auto text-center">
        <div className="text-left w-[50%] p-8">
          <h2 className="text-4xl font-semibold mb-4">
            Meet Singles In Your Area
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Find your match in the most popular cities across the globe. Be
            adventurous and find someone from other parts of the globe. You
            never know where love is hiding.
          </p>
          <button className="px-6 flex gap-2 items-center py-3 bg-blue-600 text-white rounded-full mb-12">
            Search Near You <FaLocationDot />
          </button>
        </div>
        <div className="flex w-[500px] gap-6">
          {cities.map((city, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <img
                src={city.img}
                alt={city.name}
                className="w-full h-[400px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-2xl">{city.icon}</div>
                <h3 className="text-xl font-semibold">{city.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-[500px] gap-6">
          {seccities.map((city, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg group"
            >
              <img
                src={city.img}
                alt={city.name}
                className="w-full h-[400px] object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="absolute bottom-4 left-4 text-white">
                <div className="text-2xl">{city.icon}</div>
                <h3 className="text-xl font-semibold">{city.name}</h3>
              </div>
            </div>
          ))}
        </div>
    </section>
  );
};

export default Chat;
