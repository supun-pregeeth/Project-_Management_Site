import React, { useState } from 'react';
import '../Style/JoinTeam.css';

const JoinTeam = () => {
  const [filters, setFilters] = useState({
    category: '',
    skills: [],
    commitment: '',
    search: ''
  });

  const [selectedProject, setSelectedProject] = useState(null);

  
  const projects = [
    {
      id: 1,
      title: "AI-Powered Learning Platform",
      description: "Developing an adaptive learning system that personalizes educational content based on student performance.",
      category: "AI/ML",
      skillsNeeded: ["Python", "TensorFlow", "React", "Node.js"],
      teamSize: 4,
      currentMembers: 2,
      commitment: "Medium",
      duration: "3 months",
      creator: "Dr. Smith (Computer Science Dept.)",
      postedDate: "2023-10-15"
    },
    {
      id: 2,
      title: "Sustainable Campus Initiative",
      description: "Creating smart waste management systems and energy monitoring solutions for a greener campus.",
      category: "IoT",
      skillsNeeded: ["Arduino", "C++", "UI/UX Design", "Data Analysis"],
      teamSize: 5,
      currentMembers: 3,
      commitment: "High",
      duration: "6 months",
      creator: "Environmental Science Club",
      postedDate: "2023-10-10"
    },
    {
      id: 3,
      title: "Healthcare Mobile App",
      description: "Building a telehealth application connecting students with healthcare professionals on campus.",
      category: "Mobile Development",
      skillsNeeded: ["Flutter", "Firebase", "API Integration", "UI Design"],
      teamSize: 3,
      currentMembers: 1,
      commitment: "Medium",
      duration: "4 months",
      creator: "Medical Students Association",
      postedDate: "2023-10-05"
    },
    {
      id: 4,
      title: "Virtual Campus Tour",
      description: "Creating an immersive VR experience showcasing campus facilities for prospective students.",
      category: "VR/AR",
      skillsNeeded: ["Unity", "3D Modeling", "C#", "UI/UX Design"],
      teamSize: 4,
      currentMembers: 4,
      commitment: "Low",
      duration: "2 months",
      creator: "University Admissions Office",
      postedDate: "2023-09-28"
    }
  ];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({
      ...filters,
      [name]: value
    });
  };

  const handleProjectSelect = (project) => {
    setSelectedProject(project);
  };

  const handleJoinRequest = (projectId) => {
    // In a real app, this would send a request to the backend
    alert(`Join request sent for project #${projectId}`);
    setSelectedProject(null);
  };

  const filteredProjects = projects.filter(project => {
    return (
      (filters.category === '' || project.category === filters.category) &&
      (filters.commitment === '' || project.commitment === filters.commitment) &&
      (filters.search === '' || 
        project.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        project.description.toLowerCase().includes(filters.search.toLowerCase()))
    );
  });

  return (
    <div className="join-team-container">
      <div className="join-team-header">
        <h1>Join a Project Team</h1>
        <p>Find exciting projects to contribute to and collaborate with other students</p>
      </div>

      <div className="join-team-content">
        <div className="filters-section">
          <h3>Filter Projects</h3>
          <div className="filters-grid">
            <div className="filter-group">
              <label htmlFor="search">Search</label>
              <input
                type="text"
                id="search"
                name="search"
                value={filters.search}
                onChange={handleFilterChange}
                placeholder="Search projects..."
              />
            </div>

            <div className="filter-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
              >
                <option value="">All Categories</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile Development">Mobile Development</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Data Science">Data Science</option>
                <option value="IoT">IoT</option>
                <option value="VR/AR">VR/AR</option>
                <option value="Game Development">Game Development</option>
                <option value="Research">Research</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="commitment">Time Commitment</label>
              <select
                id="commitment"
                name="commitment"
                value={filters.commitment}
                onChange={handleFilterChange}
              >
                <option value="">Any Commitment</option>
                <option value="Low">Low (1-5 hrs/week)</option>
                <option value="Medium">Medium (5-10 hrs/week)</option>
                <option value="High">High (10+ hrs/week)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="projects-list">
          <h3>Available Projects ({filteredProjects.length})</h3>
          
          {filteredProjects.length === 0 ? (
            <div className="no-projects">
              <p>No projects match your filters. Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="projects-grid">
              {filteredProjects.map(project => (
                <div key={project.id} className="project-card">
                  <div className="project-header">
                    <h4>{project.title}</h4>
                    <span className={`status ${project.currentMembers >= project.teamSize ? 'full' : 'open'}`}>
                      {project.currentMembers >= project.teamSize ? 'Team Full' : 'Looking for Members'}
                    </span>
                  </div>
                  
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-details">
                    <div className="detail-item">
                      <span className="label">Category:</span>
                      <span className="value">{project.category}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Team:</span>
                      <span className="value">{project.currentMembers}/{project.teamSize} members</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Commitment:</span>
                      <span className="value">{project.commitment}</span>
                    </div>
                    
                    <div className="detail-item">
                      <span className="label">Duration:</span>
                      <span className="value">{project.duration}</span>
                    </div>
                  </div>
                  
                  <div className="skills-needed">
                    <h5>Skills Needed:</h5>
                    <div className="skills-list">
                      {project.skillsNeeded.map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="project-footer">
                    <button 
                      onClick={() => handleProjectSelect(project)}
                      className="view-details-btn"
                    >
                      View Details
                    </button>
                    
                    <button 
                      onClick={() => handleJoinRequest(project.id)}
                      disabled={project.currentMembers >= project.teamSize}
                      className="join-btn"
                    >
                      {project.currentMembers >= project.teamSize ? 'Team Full' : 'Join Team'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-overlay">
          <div className="project-modal">
            <div className="modal-header">
              <h2>{selectedProject.title}</h2>
              <button onClick={() => setSelectedProject(null)} className="close-btn">×</button>
            </div>
            
            <div className="modal-content">
              <p className="project-description">{selectedProject.description}</p>
              
              <div className="modal-details">
                <div className="detail-column">
                  <div className="detail-item">
                    <span className="label">Category:</span>
                    <span className="value">{selectedProject.category}</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="label">Team Size:</span>
                    <span className="value">{selectedProject.currentMembers}/{selectedProject.teamSize} members</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="label">Time Commitment:</span>
                    <span className="value">{selectedProject.commitment}</span>
                  </div>
                </div>
                
                <div className="detail-column">
                  <div className="detail-item">
                    <span className="label">Duration:</span>
                    <span className="value">{selectedProject.duration}</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="label">Posted by:</span>
                    <span className="value">{selectedProject.creator}</span>
                  </div>
                  
                  <div className="detail-item">
                    <span className="label">Posted on:</span>
                    <span className="value">{selectedProject.postedDate}</span>
                  </div>
                </div>
              </div>
              
              <div className="skills-needed">
                <h3>Skills Needed:</h3>
                <div className="skills-list">
                  {selectedProject.skillsNeeded.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className="modal-actions">
                <button 
                  onClick={() => handleJoinRequest(selectedProject.id)}
                  disabled={selectedProject.currentMembers >= selectedProject.teamSize}
                  className="join-btn"
                >
                  {selectedProject.currentMembers >= selectedProject.teamSize ? 'Team Full' : 'Send Join Request'}
                </button>
                
                <button onClick={() => setSelectedProject(null)} className="cancel-btn">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default JoinTeam;