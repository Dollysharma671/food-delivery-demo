import React from "react";

const categories = [
  { name: "Pizza", img: "https://images.unsplash.com/photo-1594007654729-407eedc4be65" },
  { name: "Burger", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { name: "Chinese", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246" },
  { name: "Indian", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950" },
  { name: "Desserts", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307" },
];

const Categories = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Categories</h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition duration-300 cursor-pointer"
            >
              <img src={item.img} alt={item.name} className="h-40 w-full object-cover" />
              <div className="p-4 text-center font-semibold">
                {item.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
