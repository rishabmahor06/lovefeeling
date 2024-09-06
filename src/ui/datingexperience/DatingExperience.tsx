
const DatingExperience = () => {
  return (
    <div className="relative grid lg:h-lvh w-full grid-cols-1 md:grid-cols-2 lg:px-32 bg-[#f6f7f9] overflow-hidden lg:pt-0 pt-10">
      <div className='absolute inset-0 h-full w-full'>
        <img src="/heartshape.webp" alt="heart background" className='w-full h-full object-cover shape1' />
      </div>
      <div className="relative z-10 h-full w-full p-4 lg:px-10 lg:py-40">
        <div className="p-4 rounded-xl">
          <p className="lg:mb-4 lg:text-5xl text-3xl font-semibold font-climate text-[#000] tracking-wider">
            Control Your
          </p>
          <p className="lg:text-4xl font-semibold font-calibri text-[#ec008c] mb-5 text-2xl">
            Dating Experience
          </p>
          <p className="text-gray-500 font-calibri font-bold mb-10 text-xl">
            Browse through profiles of other users, find your matches, and make a lasting impression by
            sending virtual gifts. LuvFling empowers you to take control of your dating journey, ensuring
            that you connect with people who truly interest you. Explore, match, and engage at your own
            pace.
          </p>
        </div>
      </div>
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <img src="/datingex.jpeg" alt="chatsecure" />
      </div>
      <div className="chatsecure right-2 lg:block hidden">
        <img src="/balloon.webp" alt="balloon" loading="lazy" />
      </div>
      <div className="air-balloon-left one lg:block hidden">
        <img src="/balloon2.webp" alt="balloon" loading="lazy" />
      </div>

    </div>
  );
};

export default DatingExperience;
