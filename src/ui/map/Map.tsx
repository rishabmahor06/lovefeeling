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
    <div className="w-full bg-red-200 ">
      <div className="text-center text-3xl lg:text-5xl pt-10">
        <p className="lg:py-3 lg:min-h-fit font-climate text-black tracking-wider ">
          Meet <span className="text-[#F2358D] font-calibri font-bold text-2xl lg:text-5xl">Singles in Your Area</span>
        </p>
        <p className="text-black text-sm lg:text-lg mt-2 font-semibold font-calibri text-center w-[80%] mx-auto lg:block hidden">
        Explore and connect with singles in your vicinity without revealing your exact location.
        LuvFling helps you meet new people nearby, providing a perfect balance of privacy   <span className='text-[#ec008c]'>and
        accessibility. Discover local matches and plan exciting meetups with ease.</span>

        </p>
      </div>

      <div className="relative flex justify-center items-center py-12">
        <div className="relative bg-red-200  ">
          <img
            className="lg:w-[60%] h-full object-cover mx-auto"
            src="https://assets.exercism.org/assets/world-map-dee6c568ffcf836ba56816f08dccefebaaf05cf6.png"
            alt="World Map"
            loading="lazy"
          />

          <div
            className="tooltip bounce absolute text-white px-4 py-2 rounded-lg bg-red-500"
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
    </div>
  );
};

export default Map;
