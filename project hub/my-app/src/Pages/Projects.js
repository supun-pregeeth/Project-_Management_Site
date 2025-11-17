import React, { useState } from 'react';
import '../Style/Projects.css';

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    title: '',
    category: 'name'
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      title: '',
      category: 'name'
    });
    setSearchTerm('');
    setFormSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log('Form submitted:', formData);
    setFormSubmitted(true);
    
    
    setTimeout(() => {
      setFormSubmitted(false);
    }, 3000);
  };

  // Sample projects data with more details
  const projects = [
    { 
      id: 1, 
      name: "E-Commerce Platform", 
      category: "Web Development", 
      description: "A full-stack e-commerce solution with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB", "Stripe API"],
      status: "Completed"
    },
    { 
      id: 2, 
      name: "Task Management App", 
      category: "Productivity", 
      description: "A task manager with drag-and-drop functionality and team collaboration",
      technologies: ["React", "Redux", "Firebase", "Material UI"],
      status: "Live"
    },
    { 
      id: 3, 
      name: "Weather Dashboard", 
      category: "Data Visualization", 
      description: "Real-time weather data visualization with forecasting",
      technologies: ["D3.js", "React", "Weather API", "Chart.js"],
      status: "Completed"
    },
    { 
      id: 4, 
      name: "Fitness Tracker", 
      category: "Health & Wellness", 
      description: "Mobile app for tracking workouts, nutrition, and progress analytics",
      technologies: ["React Native", "GraphQL", "Python", "AWS"],
      status: "In Development"
    },
    { 
      id: 5, 
      name: "Portfolio Platform", 
      category: "Web Development", 
      description: "A responsive portfolio website template with CMS integration",
      technologies: ["Next.js", "Contentful", "Tailwind CSS", "Vercel"],
      status: "Live"
    },
    { 
      id: 6, 
      name: "AI Chatbot", 
      category: "Artificial Intelligence", 
      description: "Conversational AI assistant for customer support automation",
      technologies: ["Python", "TensorFlow", "Dialogflow", "Node.js"],
      status: "Completed"
    }
  ];

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.technologies.some(tech => 
      tech.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Categories for filtering
  const categories = ["All", ...new Set(projects.map(project => project.category))];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categoryFilteredProjects = selectedCategory === "All" 
    ? filteredProjects 
    : filteredProjects.filter(project => project.category === selectedCategory);

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h1>Our Portfolio</h1>
        <p>Explore our innovative solutions and cutting-edge projects</p>
      </div>

      <div className="projects-content">
        <div className="filters-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search projects by name, technology, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
          
          <div className="category-filters">
            <span>Filter by category:</span>
            <div className="category-buttons">
              {categories.map(category => (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="projects-grid">
          {categoryFilteredProjects.length > 0 ? (
            categoryFilteredProjects.map(project => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <div className="project-category">{project.category}</div>
                  <span className={`project-status ${project.status.replace(/\s+/g, '-').toLowerCase()}`}>
                    {project.status}
                  </span>
                </div>
                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="technologies">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <button className="project-button">View Case Study</button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-projects">
              <h3>No projects found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        <div className="contact-form">
          <h2>Interested in our work?</h2>
          <p>Get in touch with us for more information about our services</p>
          
          {formSubmitted ? (
            <div className="success-message">
              <h3>Thank you for your inquiry!</h3>
              <p>We'll get back to you shortly.</p>
            </div>
          ) : (
            <form className="project-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="title">Title</label>
                  <div className="radio-group">
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="title"
                        value="Mr"
                        checked={formData.title === 'Mr'}
                        onChange={handleInputChange}
                      />
                      <span>Mr</span>
                    </label>
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="title"
                        value="Ms"
                        checked={formData.title === 'Ms'}
                        onChange={handleInputChange}
                      />
                      <span>Ms</span>
                    </label>
                    <label className="radio-option">
                      <input
                        type="radio"
                        name="title"
                        value="Mx"
                        checked={formData.title === 'Mx'}
                        onChange={handleInputChange}
                      />
                      <span>Mx</span>
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter your first name"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="text-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="category">Interest Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="select-input"
                >
                  <option value="name">General Inquiry</option>
                  <option value="web-development">Web Development</option>
                  <option value="mobile-apps">Mobile Applications</option>
                  <option value="data-vis">Data Visualization</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>

              <div className="form-actions">
                <button type="button" onClick={handleReset} className="reset-button">
                  Clear Form
                </button>
                <button type="submit" className="submit-button">
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}