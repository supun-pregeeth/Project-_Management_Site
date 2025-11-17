// ProjectShowcase.jsx
import React, { useState, useEffect } from 'react';
import '../Style/ProjectShowcase.css';

const ProjectShowcase = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'all',
    sortBy: 'newest'
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockProjects = [
      {
        id: 1,
        title: 'AI Research Platform',
        description: 'A platform for conducting and sharing AI research with collaborative tools and dataset management.',
        category: 'Artificial Intelligence',
        status: 'active',
        likes: 15,
        teamSize: 4,
        created: '2023-10-01',
        tags: ['Machine Learning', 'Neural Networks', 'Python'],
        teamMembers: ['John Doe', 'Jane Smith', 'Mike Brown', 'Sarah Lee'],
        mentor: 'Dr. Alan Turing',
        image: 'https://via.placeholder.com/400x250/4A90E2/FFFFFF?text=AI+Research'
      },
      {
        id: 2,
        title: 'Blockchain Verification System',
        description: 'A decentralized verification system using blockchain technology for academic credentials.',
        category: 'Blockchain',
        status: 'recruiting',
        likes: 8,
        teamSize: 3,
        created: '2023-10-03',
        tags: ['Ethereum', 'Smart Contracts', 'Solidity'],
        teamMembers: ['Jane Smith', 'Alex Johnson'],
        mentor: 'Pending',
        image: 'https://via.placeholder.com/400x250/50C878/FFFFFF?text=Blockchain+Project'
      },
      {
        id: 3,
        title: 'VR Learning Environment',
        description: 'An immersive virtual reality environment for interactive learning experiences.',
        category: 'Virtual Reality',
        status: 'active',
        likes: 22,
        teamSize: 5,
        created: '2023-09-25',
        tags: ['Unity', '3D Modeling', 'Education'],
        teamMembers: ['Mike Brown', 'Emily Chen', 'David Wilson', 'Lisa Garcia', 'Robert Kim'],
        mentor: 'Dr. Susan Lee',
        image: 'https://via.placeholder.com/400x250/FF6B6B/FFFFFF?text=VR+Learning'
      },
      {
        id: 4,
        title: 'Sustainable Campus App',
        description: 'Mobile application to promote sustainability practices on campus and track environmental impact.',
        category: 'Sustainability',
        status: 'completed',
        likes: 31,
        teamSize: 6,
        created: '2023-08-15',
        tags: ['React Native', 'Sustainability', 'Mobile App'],
        teamMembers: ['Sarah Lee', 'Tom Harris', 'Olivia Martinez', 'James Wilson', 'Emma Thompson', 'Noah Davis'],
        mentor: 'Prof. Green',
        image: 'https://via.placeholder.com/400x250/2ECC71/FFFFFF?text=Sustainable+Campus'
      },
      {
        id: 5,
        title: 'Bioinformatics Data Visualizer',
        description: 'Tool for visualizing complex bioinformatics data to assist in genetic research.',
        category: 'Bioinformatics',
        status: 'active',
        likes: 17,
        teamSize: 4,
        created: '2023-10-05',
        tags: ['Python', 'Data Visualization', 'Genomics'],
        teamMembers: ['Emily Chen', 'Daniel Brown', 'Sophia Williams', 'Michael Johnson'],
        mentor: 'Dr. Patel',
        image: 'https://via.placeholder.com/400x250/9B59B6/FFFFFF?text=Bioinformatics'
      },
      {
        id: 6,
        title: 'Autonomous Campus Rover',
        description: 'Autonomous vehicle designed to deliver packages across campus efficiently.',
        category: 'Robotics',
        status: 'planning',
        likes: 12,
        teamSize: 5,
        created: '2023-10-10',
        tags: ['ROS', 'Autonomous Systems', 'Computer Vision'],
        teamMembers: ['David Wilson', 'Emma Thompson'],
        mentor: 'Pending',
        image: 'https://via.placeholder.com/400x250/E67E22/FFFFFF?text=Campus+Rover'
      }
    ];

    setProjects(mockProjects);
    setFilteredProjects(mockProjects);
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = projects;

    // Apply search term filter
    if (searchTerm) {
      result = result.filter(project => 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Apply category filter
    if (filters.category !== 'all') {
      result = result.filter(project => project.category === filters.category);
    }

    // Apply status filter
    if (filters.status !== 'all') {
      result = result.filter(project => project.status === filters.status);
    }

    // Apply sorting
    switch (filters.sortBy) {
      case 'newest':
        result = [...result].sort((a, b) => new Date(b.created) - new Date(a.created));
        break;
      case 'oldest':
        result = [...result].sort((a, b) => new Date(a.created) - new Date(b.created));
        break;
      case 'most-liked':
        result = [...result].sort((a, b) => b.likes - a.likes);
        break;
      case 'team-size':
        result = [...result].sort((a, b) => b.teamSize - a.teamSize);
        break;
      default:
        break;
    }

    setFilteredProjects(result);
  }, [searchTerm, filters, projects]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const categories = ['all', 'Artificial Intelligence', 'Blockchain', 'Virtual Reality', 'Sustainability', 'Bioinformatics', 'Robotics'];
  const statuses = ['all', 'active', 'recruiting', 'completed', 'planning'];
  const sortOptions = [
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'most-liked', label: 'Most Liked' },
    { value: 'team-size', label: 'Team Size' }
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case 'active': return 'status-active';
      case 'recruiting': return 'status-recruiting';
      case 'completed': return 'status-completed';
      case 'planning': return 'status-planning';
      default: return '';
    }
  };

  return (
    <div className="project-showcase">
      <header className="showcase-header">
        <h1>Project Showcase</h1>
        <p>Discover innovative projects from students across the university</p>
      </header>

      <div className="showcase-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Category:</label>
            <select 
              value={filters.category} 
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Status:</label>
            <select 
              value={filters.status} 
              onChange={(e) => handleFilterChange('status', e.target.value)}
            >
              {statuses.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={filters.sortBy} 
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <span className={`project-status ${getStatusClass(project.status)}`}>
                  {project.status}
                </span>
              </div>
              
              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-meta">
                  <div className="meta-item">
                    <span className="meta-label">Category:</span>
                    <span>{project.category}</span>
                  </div>
                  
                  <div className="meta-item">
                    <span className="meta-label">Team Size:</span>
                    <span>{project.teamSize} members</span>
                  </div>
                  
                  <div className="meta-item">
                    <span className="meta-label">Mentor:</span>
                    <span>{project.mentor}</span>
                  </div>
                </div>
                
                <div className="tags-container">
                  {project.tags.map(tag => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                
                <div className="project-actions">
                  <button className="btn-like">
                    <span className="like-icon">❤️</span> 
                    {project.likes}
                  </button>
                  <button className="btn-details">View Details</button>
                  <button className="btn-join">Join Team</button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="no-projects">
            <h3>No projects found</h3>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectShowcase;