import ChatSecure from "./ui/chatsecure/ChatSecure";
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
     <Map />
    </>
  );
};

export default App;
