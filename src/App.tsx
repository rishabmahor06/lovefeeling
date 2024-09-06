import AiDriven from "./ui/ai/AiDriven";
import ChatSecure from "./ui/chatsecure/ChatSecure";
import DatingGuide from "./ui/datingguide/DatingGuide";
import Footer from "./ui/footer/Footer";
import Hero from "./ui/hero/Hero";
import Interest from "./ui/interest/Interest";
import Map from "./ui/map/Map";
import Navbar from "./ui/Navbar/navbar";
import Tutorial from "./ui/tutorial/Tutorial";

const App = () => {
  return (
    <>
    <Navbar />
     <Hero/>
     <Tutorial/>
     <Interest/>
     <ChatSecure/>
     <DatingGuide/>
     <AiDriven/>
     <Map />
     <Footer />
    </>
  );
};

export default App;
