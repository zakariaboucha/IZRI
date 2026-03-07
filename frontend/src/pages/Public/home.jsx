import React from "react";
import Navbar from "../../components/client/Navbar";
import HeroSection from "../../components/client/heroSection";
import FeaturedProducts from "../../components/client/featuredProduct";
import Categories from "../../components/client/Categories";
import WhyChooseUs from "../../components/client/whyCHooseUs";
import Footer from "../../components/client/Footer";
import Tests from "../../components/client/TestSection";
import Appointments from "../../components/client/AppointementsSection";


function App() {
  return (
    <div className="App">
      <Navbar />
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