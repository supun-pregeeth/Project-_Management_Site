import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../Style/PostProject.css';

const PostProject = () => {
  const [projectData, setProjectData] = useState({
    title: '',
    description: '',
    category: '',
    requiredSkills: [],
    newSkill: '',
    teamSize: 1,
    deadline: '',
    contactEmail: '',
    resources: '',
    learningOutcomes: '',
    status: 'open'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProjectData({
      ...projectData,
      [name]: value
    });
  };

  const handleSkillAdd = () => {
    if (projectData.newSkill.trim() && !projectData.requiredSkills.includes(projectData.newSkill.trim())) {
      setProjectData({
        ...projectData,
        requiredSkills: [...projectData.requiredSkills, projectData.newSkill.trim()],
        newSkill: ''
      });
    }
  };

  const handleSkillRemove = (skillToRemove) => {
    setProjectData({
      ...projectData,
      requiredSkills: projectData.requiredSkills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  console.log('Project Data:', projectData);

  // remove frontend-only field (newSkill)
  const { newSkill, ...payload } = projectData;

  try {
    const res = await fetch('http://localhost:8080/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errorBody = await res.json();
      console.error('Error body', errorBody);
      alert('Failed to post project. Check console for details.');
      return;
    }

    const saved = await res.json();
    console.log('Saved project', saved);
    alert('Project posted successfully!');

    // reset form
    setProjectData({
      title: '',
      description: '',
      category: '',
      requiredSkills: [],
      newSkill: '', // keep for UI
      teamSize: 1,
      deadline: '',
      contactEmail: '',
      resources: '',
      learningOutcomes: '',
      status: 'open'
    });

  } catch (err) {
    console.error(err);
    alert('Network error');
  }
};


  return (
    <div className="post-project-container">
      <div className="post-project-header">
        <h1>Post a New Project</h1>
        <p>Share your project idea with the university community and find collaborators</p>
      </div>

      <form onSubmit={handleSubmit} className="post-project-form">
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-group">
            <label htmlFor="title">Project Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={projectData.title}
              onChange={handleInputChange}
              required
              placeholder="Enter a clear and descriptive title"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Project Description *</label>
            <textarea
              id="description"
              name="description"
              value={projectData.description}
              onChange={handleInputChange}
              required
              rows="5"
              placeholder="Describe your project in detail. What problem does it solve? What are your goals?"
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="category">Project Category *</label>
            <select
              id="category"
              name="category"
              value={projectData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select a category</option>
              <option value="web-development">Web Development</option>
              <option value="mobile-app">Mobile Application</option>
              <option value="data-science">Data Science</option>
              <option value="ai-ml">Artificial Intelligence & Machine Learning</option>
              <option value="iot">Internet of Things</option>
              <option value="game-development">Game Development</option>
              <option value="research">Research Project</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-section">
          <h3>Team & Skills</h3>
          <div className="form-group">
            <label htmlFor="teamSize">Required Team Size *</label>
            <input
              type="number"
              id="teamSize"
              name="teamSize"
              value={projectData.teamSize}
              onChange={handleInputChange}
              required
              min="1"
              max="20"
            />
          </div>

          <div className="form-group">
            <label>Required Skills *</label>
            <div className="skills-input-container">
              <input
                type="text"
                value={projectData.newSkill}
                onChange={(e) => setProjectData({...projectData, newSkill: e.target.value})}
                placeholder="Add required skills (e.g., React, Python, UI/Design)"
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleSkillAdd())}
              />
              <button type="button" onClick={handleSkillAdd} className="add-skill-btn">
                Add Skill
              </button>
            </div>
            <div className="skills-tags">
              {projectData.requiredSkills.map((skill, index) => (
                <span key={index} className="skill-tag">
                  {skill}
                  <button type="button" onClick={() => handleSkillRemove(skill)}>×</button>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3>Project Details</h3>
          <div className="form-group">
            <label htmlFor="deadline">Expected Deadline</label>
            <input
              type="date"
              id="deadline"
              name="deadline"
              value={projectData.deadline}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="learningOutcomes">Learning Outcomes</label>
            <textarea
              id="learningOutcomes"
              name="learningOutcomes"
              value={projectData.learningOutcomes}
              onChange={handleInputChange}
              rows="3"
              placeholder="What will team members learn from this project?"
            ></textarea>
          </div>

          <div className="form-group">
            <label htmlFor="resources">Available Resources</label>
            <textarea
              id="resources"
              name="resources"
              value={projectData.resources}
              onChange={handleInputChange}
              rows="3"
              placeholder="What resources, tools, or support do you have available?"
            ></textarea>
          </div>
        </div>

        <div className="form-section">
          <h3>Contact Information</h3>
          <div className="form-group">
            <label htmlFor="contactEmail">Contact Email *</label>
            <input
              type="email"
              id="contactEmail"
              name="contactEmail"
              value={projectData.contactEmail}
              onChange={handleInputChange}
              required
              placeholder="Your university email address"
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-btn">Post Project</button>
          <button type="button" className="cancel-btn">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default PostProject;