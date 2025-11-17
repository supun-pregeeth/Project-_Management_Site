import React, { useState } from "react";
import "../Style/Resources.css";

const Resources = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Resources data
  const resources = [
    {
      id: 1,
      title: "React Best Practices Guide",
      category: "frontend",
      type: "guide",
      description: "Comprehensive guide to building scalable React applications with modern patterns and practices.",
      link: "#",
      level: "Intermediate",
      duration: "45 min read",
      likes: 128
    },
    {
      id: 2,
      title: "CSS Grid Layout Tutorial",
      category: "frontend",
      type: "tutorial",
      description: "Learn how to create complex layouts with CSS Grid through practical examples and exercises.",
      link: "#",
      level: "Beginner",
      duration: "30 min read",
      likes: 96
    },
    {
      id: 3,
      title: "Node.js Security Checklist",
      category: "backend",
      type: "checklist",
      description: "Essential security practices for Node.js applications to prevent common vulnerabilities.",
      link: "#",
      level: "Advanced",
      duration: "20 min read",
      likes: 142
    },
    {
      id: 4,
      title: "UI Design System Template",
      category: "design",
      type: "template",
      description: "Fully customizable design system template for maintaining consistency across products.",
      link: "#",
      level: "All Levels",
      duration: "Download",
      likes: 201
    },
    {
      id: 5,
      title: "JavaScript Performance Optimization",
      category: "frontend",
      type: "article",
      description: "Advanced techniques for optimizing JavaScript performance in resource-constrained environments.",
      link: "#",
      level: "Advanced",
      duration: "35 min read",
      likes: 87
    },
    {
      id: 6,
      title: "REST API Design Principles",
      category: "backend",
      type: "guide",
      description: "Best practices for designing clean, maintainable, and developer-friendly REST APIs.",
      link: "#",
      level: "Intermediate",
      duration: "25 min read",
      likes: 153
    },
    {
      id: 7,
      title: "Figma Component Library",
      category: "design",
      type: "library",
      description: "Comprehensive component library for accelerating UI design and prototyping in Figma.",
      link: "#",
      level: "All Levels",
      duration: "Download",
      likes: 178
    },
    {
      id: 8,
      title: "DevOps Pipeline Setup",
      category: "devops",
      type: "tutorial",
      description: "Step-by-step guide to setting up a complete CI/CD pipeline for modern web applications.",
      link: "#",
      level: "Intermediate",
      duration: "40 min read",
      likes: 112
    }
  ];

  // Categories for filtering
  const categories = [
    { id: "all", name: "All Resources" },
    { id: "frontend", name: "Frontend" },
    { id: "backend", name: "Backend" },
    { id: "design", name: "UI/UX Design" },
    { id: "devops", name: "DevOps" }
  ];

  // Resource types
  const types = [
    { id: "guide", name: "Guides", icon: "📚" },
    { id: "tutorial", name: "Tutorials", icon: "🎓" },
    { id: "article", name: "Articles", icon: "📝" },
    { id: "template", name: "Templates", icon: "📁" },
    { id: "checklist", name: "Checklists", icon: "✅" },
    { id: "library", name: "Libraries", icon: "📦" }
  ];

  // Filter resources based on category and search term
  const filteredResources = resources.filter(resource => {
    const matchesCategory = activeCategory === "all" || resource.category === activeCategory;
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Get resource type info
  const getTypeInfo = (typeId) => {
    return types.find(type => type.id === typeId) || { name: typeId, icon: "📄" };
  };

  return (
    <div className="resources-container">
      <div className="resources-header">
        <h1>Developer Resources</h1>
        <p>Curated collection of guides, tutorials, and tools to accelerate your development process</p>
      </div>

      <div className="resources-content">
        {/* Search and Filter Section */}
        <div className="resources-filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search resources..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>

          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category.id}
                className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="resources-grid">
          {filteredResources.length > 0 ? (
            filteredResources.map(resource => {
              const typeInfo = getTypeInfo(resource.type);
              return (
                <div key={resource.id} className="resource-card">
                  <div className="resource-header">
                    <span className="resource-type">{typeInfo.icon} {typeInfo.name}</span>
                    <span className={`resource-level ${resource.level.toLowerCase().replace(' ', '-')}`}>
                      {resource.level}
                    </span>
                  </div>
                  
                  <div className="resource-content">
                    <h3>{resource.title}</h3>
                    <p>{resource.description}</p>
                    
                    <div className="resource-meta">
                      <span className="resource-duration">{resource.duration}</span>
                      <span className="resource-likes">❤️ {resource.likes}</span>
                    </div>
                  </div>
                  
                  <div className="resource-actions">
                    <button className="resource-button">View Resource</button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="no-resources">
              <h3>No resources found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>

        {/* Newsletter Section */}
        <div className="newsletter-section">
          <div className="newsletter-content">
            <h2>Stay Updated with New Resources</h2>
            <p>Join our newsletter to receive weekly updates with new tutorials, guides, and development resources</p>
            
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email address"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-button">Subscribe</button>
            </form>
            
            <p className="newsletter-note">We respect your privacy. Unsubscribe at any time.</p>
          </div>
        </div>

        {/* Resource Types Overview */}
        <div className="types-section">
          <h2>Types of Resources</h2>
          <div className="types-grid">
            {types.map(type => (
              <div key={type.id} className="type-card">
                <div className="type-icon">{type.icon}</div>
                <h3>{type.name}</h3>
                <p>Comprehensive {type.name.toLowerCase()} for developers of all skill levels</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;