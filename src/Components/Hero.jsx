import React from "react";

const Hero = () => {
  return (
    <section className="bg-[url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092')] bg-cover bg-center h-[90vh] flex items-center">
      <div className="bg-black/60 w-full h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h2 className="text-4xl md:text-6xl font-bold leading-tight">
            Delicious Food Delivered To Your Doorstep
          </h2>
          <p className="mt-4 text-lg md:text-xl">
            Order your favorite meals from top restaurants near you.
          </p>
          <button className="mt-6 bg-orange-500 px-6 py-3 rounded-full text-lg hover:bg-orange-600 transition duration-300">
            Order Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
