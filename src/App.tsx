import Hero from "./ui/hero/Hero";
import Interest from "./ui/interest/Interest";
import Navbar from "./ui/Navbar/navbar";
import Tutorial from "./ui/tutorial/Tutorial";

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Tutorial />
      <Interest />
    </>
  );
};

export default App;
