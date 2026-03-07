import React from "react";

const categories = [
  { id: 1, name: "Lunettes de vue", icon: "👓" },
  { id: 2, name: "Lunettes de soleil", icon: "😎" },
  { id: 3, name: "Lentilles", icon: "🔍" },
];

const Categories = () => {
  return (
    <section className="py-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Categories</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white shadow-md rounded-lg p-8 w-48 text-center hover:shadow-xl transition cursor-pointer"
          >
            <span className="text-6xl">{cat.icon}</span>
            <h3 className="text-gray-900 font-semibold mt-4">{cat.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;