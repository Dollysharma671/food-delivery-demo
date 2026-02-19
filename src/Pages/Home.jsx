import React from "react";
import Hero from "../Components/Hero";
import Categories from "../Components/Categories";
import PopularDishes from "../Components/PopularDishes";
import Features from "../Components/FeaturesSection";
import Footer from "../Components/Footer";

const Home = () => {
  return (
    <>
      <Hero />
      <Categories />
      <PopularDishes />
      <Features />
      <Footer />
    </>
  );
};

export default Home;
