/* import React, { useState } from "react";
import "../Style/Home.css";  // Optional: for styling

const FeaturedProjects = ({ projects: initialProjects }) => {
  // Local state for projects (optional, if you want to update dynamically)
  const [projects] = useState(initialProjects || [
    { id: 1, title: "IoT Smart Home", category: "IoT", featured: true, trending: true },
    { id: 2, title: "AI Chatbot", category: "Software", featured: true, trending: false },
    { id: 3, title: "Robotics Arm", category: "Robotics", featured: false, trending: true },
    { id: 4, title: "Solar Energy Monitor", category: "Electrical", featured: false, trending: false },
  ]);

  // Filter featured projects
  const featuredProjects = projects.filter(project => project.featured);

  return (
    <div className="featured-section">
      <h2>🌟 Featured Projects</h2>
      <div className="featured-grid">
        {featuredProjects.length > 0 ? (
          featuredProjects.map(project => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.category}</p>
            </div>
          ))
        ) : (
          <p>No featured projects found.</p>
        )}
      </div>
    </div>
  );
};

export default FeaturedProjects;
 */