import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Style/Hero.css"; 



const Hero = () => {

  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault(); 
    console.log("Searching for:", searchQuery);
    
  };

  const handlePostProject = () => {
    console.log("Redirect to post project page");
    
  };

  const handleJoinTeam = () => {
    console.log("Redirect to join team page");

  };  

  return (
    <section className="hero">
      <div className="hero-content">

        <h1 className="header-text">Welcome to Ruhuna<br/> Project Hub</h1>
        <p className="t-text">Discover projects, connect with teams, and collaborate to build the future.</p>

        <form className="main-search-form" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-bar"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search projects" 
          />
          <button type="submit">Search</button>
        </form>

        <div className="hero-buttons">
          <Link to="/postproject">
          <button className="post-project-btn" onClick={handlePostProject}>
             Post a Project
          </button>
          </Link>

          <Link to="/jointeams">
          <button className="join-team-btn" onClick={handleJoinTeam}>
            Join a Team
          </button>
          </Link>
          <Link to="/AdminDashboard">
          <button>
            admin
          </button>
          </Link >
          
        </div>

      </div>
    </section>
  );
};


export default Hero;
