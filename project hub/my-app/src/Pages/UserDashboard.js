import React, { useState, useEffect } from 'react';
import '../Style/UserDashboard.css';

const UserDashboard = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [myProjects, setMyProjects] = useState([]);
  const [myTeams, setMyTeams] = useState([]);
  const [availableProjects, setAvailableProjects] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Mock user data - replace with actual authentication
  useEffect(() => {
    // In real app, get this from auth context or localStorage
    const userData = {
      id: 1,
      name: 'John Doe',
      email: 'john@ruh.ac.lk',
      role: 'student', // or 'mentor'
      department: 'Computer Science',
      joinDate: '2023-09-15',
      avatar: 'JD'
    };
    setUser(userData);
  }, []);

  // Fetch user-specific data
  useEffect(() => {
    if (user) {
      // Mock data - replace with actual API calls
      setMyProjects([
        { 
          id: 1, 
          title: 'AI Research Platform', 
          description: 'Developing an AI-powered research assistance tool',
          status: 'in-progress',
          progress: 65,
          deadline: '2023-12-20',
          team: 'Team Alpha'
        },
        { 
          id: 2, 
          title: 'Blockchain Verification', 
          description: 'Creating a blockchain-based document verification system',
          status: 'planning',
          progress: 20,
          deadline: '2024-02-15',
          team: 'Tech Innovators'
        }
      ]);

      setMyTeams([
        {
          id: 1,
          name: 'Team Alpha',
          project: 'AI Research Platform',
          members: [
            { name: 'John Doe', role: 'Developer' },
            { name: 'Jane Smith', role: 'Researcher' },
            { name: 'Mike Johnson', role: 'Designer' }
          ],
          mentor: 'Dr. Alan Turing',
          meetingSchedule: 'Every Friday 2:00 PM'
        }
      ]);

      setAvailableProjects([
        {
          id: 3,
          title: 'VR Learning Environment',
          description: 'Virtual reality platform for interactive learning',
          skillsRequired: ['Unity', 'C#', '3D Modeling'],
          teamSize: 4,
          currentMembers: 2,
          mentor: 'Dr. Susan Lee',
          deadline: '2024-03-30'
        }
      ]);

      setNotifications([
        { id: 1, type: 'team', message: 'New meeting scheduled for Team Alpha', time: '2 hours ago', read: false },
        { id: 2, type: 'project', message: 'Project deadline approaching: AI Research Platform', time: '1 day ago', read: true },
        { id: 3, type: 'system', message: 'Welcome to Ruhuna Project Hub!', time: '3 days ago', read: true }
      ]);
    }
  }, [user]);

  // Project actions
  const handleJoinProject = (projectId) => {
    if (window.confirm('Are you sure you want to join this project?')) {
      alert(`Joined project ${projectId}`);
      // API call to join project
    }
  };

  const handleLeaveTeam = (teamId) => {
    if (window.confirm('Are you sure you want to leave this team?')) {
      alert(`Left team ${teamId}`);
      // API call to leave team
    }
  };

  const handleUpdateProgress = (projectId, progress) => {
    const newProgress = window.prompt('Enter progress percentage:', progress);
    if (newProgress && newProgress >= 0 && newProgress <= 100) {
      alert(`Updated progress for project ${projectId} to ${newProgress}%`);
      // API call to update progress
    }
  };

  // Render components based on user role
  const renderStudentOverview = () => (
    <div className="overview-grid">
      <div className="welcome-card">
        <h2>Welcome back, {user?.name}!</h2>
        <p>Computer Science Department</p>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">{myProjects.length}</span>
            <span className="stat-label">Active Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{myTeams.length}</span>
            <span className="stat-label">Teams</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">
              {notifications.filter(n => !n.read).length}
            </span>
            <span className="stat-label">Unread Notifications</span>
          </div>
        </div>
      </div>

      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="action-buttons">
          <button className="btn-primary">Browse Projects</button>
          <button className="btn-secondary">Create Team</button>
          <button className="btn-outline">Find Teammates</button>
        </div>
      </div>

      <div className="upcoming-deadlines">
        <h3>Upcoming Deadlines</h3>
        {myProjects.slice(0, 3).map(project => (
          <div key={project.id} className="deadline-item">
            <span className="project-name">{project.title}</span>
            <span className="deadline-date">{project.deadline}</span>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        {notifications.slice(0, 4).map(notification => (
          <div key={notification.id} className={`activity-item ${notification.read ? 'read' : 'unread'}`}>
            <p>{notification.message}</p>
            <span className="activity-time">{notification.time}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMentorOverview = () => (
    <div className="overview-grid">
      <div className="welcome-card">
        <h2>Welcome, Dr. {user?.name}!</h2>
        <p>Mentor Dashboard</p>
        <div className="stats">
          <div className="stat-item">
            <span className="stat-number">5</span>
            <span className="stat-label">Teams Mentoring</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">Pending Reviews</span>
          </div>
        </div>
      </div>
      {/* Add mentor-specific content */}
    </div>
  );

  const renderMyProjects = () => (
    <div className="projects-grid">
      {myProjects.map(project => (
        <div key={project.id} className="project-card">
          <div className="project-header">
            <h3>{project.title}</h3>
            <span className={`status-badge ${project.status}`}>
              {project.status}
            </span>
          </div>
          <p className="project-description">{project.description}</p>
          <div className="project-details">
            <span>Team: {project.team}</span>
            <span>Deadline: {project.deadline}</span>
          </div>
          <div className="progress-section">
            <div className="progress-info">
              <span>Progress: {project.progress}%</span>
              <button 
                className="btn-small"
                onClick={() => handleUpdateProgress(project.id, project.progress)}
              >
                Update
              </button>
            </div>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
          <div className="project-actions">
            <button className="btn-primary">View Details</button>
            <button className="btn-outline">Team Chat</button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderMyTeams = () => (
    <div className="teams-container">
      {myTeams.map(team => (
        <div key={team.id} className="team-card">
          <div className="team-header">
            <h3>{team.name}</h3>
            <button 
              className="btn-warning"
              onClick={() => handleLeaveTeam(team.id)}
            >
              Leave Team
            </button>
          </div>
          <p><strong>Project:</strong> {team.project}</p>
          <p><strong>Mentor:</strong> {team.mentor}</p>
          <p><strong>Next Meeting:</strong> {team.meetingSchedule}</p>
          
          <div className="team-members">
            <h4>Team Members:</h4>
            {team.members.map((member, index) => (
              <div key={index} className="member-item">
                <span className="member-name">{member.name}</span>
                <span className="member-role">{member.role}</span>
              </div>
            ))}
          </div>
          
          <div className="team-actions">
            <button className="btn-primary">Team Dashboard</button>
            <button className="btn-secondary">Schedule Meeting</button>
          </div>
        </div>
      ))}
    </div>
  );

  const renderBrowseProjects = () => (
    <div className="projects-list">
      {availableProjects.map(project => (
        <div key={project.id} className="available-project-card">
          <div className="project-info">
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-meta">
              <span>Team Size: {project.currentMembers}/{project.teamSize}</span>
              <span>Mentor: {project.mentor}</span>
              <span>Deadline: {project.deadline}</span>
            </div>
            <div className="skills-required">
              {project.skillsRequired.map((skill, index) => (
                <span key={index} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
          <div className="project-actions">
            <button 
              className="btn-primary"
              onClick={() => handleJoinProject(project.id)}
            >
              Join Project
            </button>
            <button className="btn-outline">View Details</button>
          </div>
        </div>
      ))}
    </div>
  );

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="user-dashboard">
      <div className="dashboard-header">
        <div className="user-info">
          <div className="user-avatar">{user.avatar}</div>
          <div>
            <h1>{user.name}</h1>
            <p>{user.department} • {user.role}</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-notification">
            🔔 {notifications.filter(n => !n.read).length > 0 && 
              <span className="notification-badge">
                {notifications.filter(n => !n.read).length}
              </span>
            }
          </button>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={activeTab === 'overview' ? 'active' : ''}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={activeTab === 'projects' ? 'active' : ''}
          onClick={() => setActiveTab('projects')}
        >
          My Projects
        </button>
        <button 
          className={activeTab === 'teams' ? 'active' : ''}
          onClick={() => setActiveTab('teams')}
        >
          My Teams
        </button>
        <button 
          className={activeTab === 'browse' ? 'active' : ''}
          onClick={() => setActiveTab('browse')}
        >
          Browse Projects
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          user.role === 'student' ? renderStudentOverview() : renderMentorOverview()
        )}
        {activeTab === 'projects' && renderMyProjects()}
        {activeTab === 'teams' && renderMyTeams()}
        {activeTab === 'browse' && renderBrowseProjects()}
      </div>
    </div>
  );
};

export default UserDashboard;