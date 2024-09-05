import React, { useState, useEffect } from "react";

const cities = [
  "Delhi",
  "Mumbai",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Kolkata",
  "Pune",
  "Jaipur",
  "Ahmedabad",
  "Surat",
  "Lucknow",
  "Kanpur",
  "Nagpur",
  "Indore",
  "Bhopal",
  "Patna",
  "Ludhiana",
  "Agra",
  "Vadodara",
  "Varanasi",
];

const names = [
  "Aarav",
  "Anaya",
  "Kavya",
  "Ishaan",
  "Naina",
  "Vihaan",
  "Saanvi",
  "Aryan",
  "Tara",
  "Aditya",
  "Rhea",
  "Dev",
  "Maya",
  "Arjun",
  "Neha",
  "Karan",
  "Pooja",
  "Aditi",
  "Siddharth",
  "Priya",
];

const Map: React.FC = () => {
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const [person, setPerson] = useState({ name: names[0], city: cities[0] });

  useEffect(() => {
    const changePositionAndPerson = () => {
      const randomTop = Math.floor(Math.random() * 80) + 10;
      const randomLeft = Math.floor(Math.random() * 80) + 10;
      setPosition({ top: randomTop, left: randomLeft });

      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomCity = cities[Math.floor(Math.random() * cities.length)];
      setPerson({ name: randomName, city: randomCity });
    };

    const intervalId = setInterval(changePositionAndPerson, 3000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="w-full  mt-16">
      <div className=" text-center text-5xl lg:text-6xl ">
        <p className=" lg:py-3 m in-h-20 lg:min-h-fit font-climate text-[#F2358D] tracking-wider">
          Discover
        </p>
        <p className=" lg:text-4xl font-bold text-[#363636] mb-5 text-sm font-calibri">
          Shared Interests
        </p>
      </div>
      <div className="relative w-full py-12 h-[500px]">
        <img
          className="w-full gradientcss p-8"
          src="https://assets.exercism.org/assets/world-map-dee6c568ffcf836ba56816f08dccefebaaf05cf6.png"
          alt="World Map"
        />

        <div
          className="tooltip bounce absolute bg-purple-500 text-white px-4 py-2 rounded-lg"
          style={{
            top: `${position.top}%`,
            left: `${position.left}%`,
            transform: "translate(-50%, -50%)",
          }}
        >
          Hello, I'm {person.name} from {person.city}
          <div className="tooltip-arrow"></div>
        </div>
      </div>
    </div>
  );
};

export default Map;
