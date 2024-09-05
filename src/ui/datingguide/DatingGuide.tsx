
const DatingGuide = () => {
  return (
    <section className="bg-red-200 py-12 lg:px-32 px-5  lg:h-[80vh] relative">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 items-center lg:h-[60vh] h-lvh">
        <div className="text-5xl lg:text-7xl">
          <p className="lg:py-3 lg:min-h-fit font-bold font-calibri text-[#000] tracking-wider">
            Simplify
          </p>
          <p className="lg:text-4xl font-bold text-[#F2358D] mb-5 text-2xl font-calibri">
            Your Dating Life
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-gray-100  rounded-lg shadow-md flex items-center">
            <img src="/dating1.png" alt="Phone" className="mr-4 h-24" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-calibri">
                Get Started in <span className="text-red-500">2 minutes!</span>
              </h3>
            </div>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg shadow-md flex items-center">
            <img src="https://d33tflfwlj5scn.cloudfront.net/static/landing-flirt/img/slider2.png" alt="Profile" className="rounded-full mr-4 h-24" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-calibri">
                Like or dislike people around you
              </h3>
            </div>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg shadow-md flex items-center">
            <img src="https://d33tflfwlj5scn.cloudfront.net/static/landing-flirt/img/hearts.svg" alt="Chat" className="w-1/2 mr-4 h-24" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-calibri">
                Open private chat with your match
              </h3>
            </div>
          </div>

          <div className="p-6 bg-gray-100 rounded-lg shadow-md flex items-center">
            <img src="https://d33tflfwlj5scn.cloudfront.net/static/landing-flirt/img/feelings.svg" alt="Gift" className="w-1/2 mr-4 h-24" />
            <div>
              <h3 className="text-xl font-bold text-gray-900 font-calibri">
                Exchange gifts
              </h3>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full lg:block hidden">
        <img
          src="taj.webp"
          alt="Bottom Decoration"
          className="mx-auto "
          loading="lazy"
        />
      </div>
    </section>
  );
};

export default DatingGuide;
