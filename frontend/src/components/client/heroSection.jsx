import React from "react";
import heroImage from "../../assets/glasses-hero.png"; // replace with your image path

const HeroSection = () => {
  return (
    <section className="bg-blue-600 text-white p-20 flex flex-col md:flex-row items-center justify-between gap-10">
      <div className="md:w-1/2">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Find Your Perfect Glasses
        </h1>
        <p className="text-lg mb-6">
          High quality optical glasses with modern style and comfort
        </p>
        <button className="bg-white text-blue-600 px-6 py-3 rounded hover:bg-gray-100 transition">
          Shop Now
        </button>
      </div>
      <div className="md:w-1/2">
        <img src={heroImage} alt="Glasses Hero" className="w-full rounded shadow-lg" />
      </div>
    </section>
  );
};

export default HeroSection;