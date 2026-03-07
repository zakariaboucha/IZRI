import React from "react";

const features = [
  { icon: "🚚", title: "Fast Delivery" },
  { icon: "💳", title: "Secure Payment" },
  { icon: "👓", title: "High Quality Glasses" },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Why Choose Us
      </h2>
      <div className="flex flex-wrap justify-center gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="text-center w-48">
            <span className="text-6xl">{feature.icon}</span>
            <h3 className="text-gray-900 font-semibold mt-4">{feature.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;