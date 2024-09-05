import React from 'react';

const AiDriven = () => {
  const groups = [
    { id: 1, name: 'Personalised Match Recommendations', img: '/hd.png' ,desc:' Our AI algorithms analyse user preferences, behaviours, and interactions to provide highly personalised match suggestions, ensuring you connect with compatible individuals'},
    { id: 2, name: 'Behavioural Analysis',img: '/hd.png',desc:' By monitoring and learning from user interactions, our AIcontinually improves the matching process, presenting you with the most relevant and compatible profiles' },
    { id: 3, name: 'Natural Language Processing (NLP)', img: '/hd.png' ,desc:' NLP interprets and understands user inputs,enhancing communication and providing more accurate match suggestions based on conversational nuances.'},
    { id: 4, name: 'Profile Verification', img: '/hd.png',desc:': AI-driven image and data verification ensures authenticity and reduces the presence of fake profiles, creating a safer dating environment.' },
  ];

  return (
    <section className="bg-white py-10 lg:px-32 px-5">
      <div className="text-center mb-10">
        <p className="text-[#F2358D] font-bold font-calibri text-3xl lg:text-5xl">
        AI-Driven  <span className='text-[#000] font-bold font-climate tracking-widest'>Matchmaking</span>

        </p>
        <p className="text-black lg:text-lg text-sm mt-2 font-semibold font-calibri">
        LuvFling leverages advanced AI technology to enhance your dating  <span className='text-[#ec008c]'> experience by solving
        key problems in the dating world</span>

        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {groups.map((group, index) => (
          <div
            key={index}
            className={`p-6 gradientcss rounded-lg shadow-lg`}
          >
            <img
              src={group.img}
              alt={group.name}
              className="rounded-lg w-full h-40 object-cover"
              loading='lazy'
            />
            <div className="text-white mt-4">
              <h3 className="text-xl font-bold">{group.name}</h3>
              <p className="text-sm">
               {group.desc}
              </p>
             
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AiDriven;
