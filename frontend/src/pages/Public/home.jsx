import React from "react";
import Navbar from "../../components/public/Navbar";
import HeroSection from "../../components/client/heroSection";
import FeaturedProducts from "../../components/client/featuredProduct";
import Categories from "../../components/client/Categories";
import WhyChooseUs from "../../components/client/whyCHooseUs";
import Footer from "../../components/public/Footer";
import Tests from "../../components/client/TestSection";
import Appointments from "../../components/client/AppointementsSection";
import { useDarkMode } from "../../context/DarkModeContext";

function App() {
  const { isDarkMode } = useDarkMode();
  
  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      
      <HeroSection />
      <FeaturedProducts/>
      <Categories />
      <WhyChooseUs />
      <Appointments />
      <Tests />
      <Footer />
    </div>
  );
}

export default App;