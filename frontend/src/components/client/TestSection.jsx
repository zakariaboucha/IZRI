import React from "react";

const tests = [
  { id: 1, title: "Visual Acuity Test", description: "Check your eyesight clarity" },
  { id: 2, title: "Color Blindness Test", description: "Check your color perception" },
  { id: 3, title: "Eye Pressure Test", description: "Measure eye pressure for glaucoma" },
];

const Tests = () => {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Eye Tests</h2>
      <p className="text-gray-700 text-center mb-8">
        Discover our tests and check your vision
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {tests.map((test) => (
          <div
            key={test.id}
            className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition text-center"
          >
            <h3 className="text-xl font-semibold mb-2">{test.title}</h3>
            <p className="text-gray-700 mb-4">{test.description}</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition">
              Take Test
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tests;