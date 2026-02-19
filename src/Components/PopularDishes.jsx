import React from "react";

const dishes = [
  { name: "Margherita Pizza", price: "₹299", img: "https://images.unsplash.com/photo-1601924638867-3ec2b6b95a0f" },
  { name: "Cheese Burger", price: "₹199", img: "https://images.unsplash.com/photo-1550547660-d9450f859349" },
  { name: "Noodles", price: "₹149", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246" },
  { name: "Paneer Butter Masala", price: "₹249", img: "https://images.unsplash.com/photo-1601050690597-df0568f70950" },
  { name: "Chocolate Cake", price: "₹179", img: "https://images.unsplash.com/photo-1551024506-0bccd828d307" },
  { name: "French Fries", price: "₹99", img: "https://images.unsplash.com/photo-1576107232684-1279f390859f" },
];

const PopularDishes = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Dishes
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {dishes.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            >
              <img src={item.img} alt={item.name} className="h-52 w-full object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-orange-500 font-bold mt-2">{item.price}</p>
                <button className="mt-4 w-full bg-orange-500 text-white py-2 rounded-full hover:bg-orange-600 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
