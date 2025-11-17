import React, { useState } from "react";
import Hero from "../Components/Hero";
import FeaturedProjects from "../Components/FeaturedProjects";
import "../Style/Home.css"; 
/* import TrendingProjects from "./components/TrendingProjects"; */

const Home = () => {
  
  return (
    <div className="home-content">
      <Hero />
      {/* <FeaturedProjects projects={featuredProjects} /> */}
      {/*  <TrendingProjects projects={trendingProjects} /> */}
    </div>
  );
};

export default Home;
