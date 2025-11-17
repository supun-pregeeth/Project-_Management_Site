import React, { useState, useEffect } from 'react';
import '../Style/AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [projects, setProjects] = useState([]);
  const [teams, setTeams] = useState([]);
  const [mentors, setMentors] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProjects: 0,
    activeTeams: 0,
    pendingApprovals: 0
  });

  // ---------------- Fetch Data ----------------
 const fetchUsers = async () => {
  try {
    const res = await fetch('http://localhost:8080/api/users');
    if (!res.ok) throw new Error('Failed to fetch users');
    const data = await res.json();
    setUsers(data); // show all users including new ones
  } catch (err) {
    console.error(err);
    alert('Error fetching users from backend, using fallback data.');

    // fallback local users
    setUsers([
      { id: 1, name: 'John Doe', email: 'john@uni.edu', role: 'student', status: 'active', joinDate: '2023-09-15' },
      { id: 2, name: 'Jane Smith', email: 'jane@uni.edu', role: 'student', status: 'active', joinDate: '2023-09-10' },
      { id: 3, name: 'Dr. Alan Turing', email: 'alan@cs.uni.edu', role: 'mentor', status: 'active', joinDate: '2023-08-20' }
    ]);
  }
};




  const fetchProjects = async () => {
    try {
      const res = await fetch('http://localhost:8080/api/projects'); // GET all projects
      if (!res.ok) throw new Error('Failed to fetch projects');
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error(err);
      alert('Error fetching projects from backend');
      // fallback local state
      setProjects([
        { id: 1, title: 'AI Research Platform', teamSize: 4, deadline: '2023-12-20', status: 'open' },
        { id: 2, title: 'Blockchain Verification System', teamSize: 3, deadline: '2023-11-15', status: 'open' }
      ]);
    }
  };

  const fetchTeams = async () => {
    setTeams([
      { id: 1, name: 'Team Alpha', project: 'AI Research Platform', members: 4, mentor: 'Dr. Alan Turing', status: 'active' },
      { id: 2, name: 'Tech Innovators', project: 'Blockchain Verification System', members: 3, mentor: 'Pending', status: 'forming' },
      { id: 3, name: 'VR Pioneers', project: 'VR Learning Environment', members: 5, mentor: 'Dr. Susan Lee', status: 'active' }
    ]);
  };

  const fetchMentors = async () => {
    setMentors([
      { id: 1, name: 'Dr. Alan Turing', department: 'Computer Science', projects: 3, status: 'active' },
      { id: 2, name: 'Dr. Susan Lee', department: 'Digital Media', projects: 2, status: 'active' },
      { id: 3, name: 'Prof. Robert Kim', department: 'Engineering', projects: 0, status: 'available' }
    ]);
  };

  const fetchStats = async () => {
    setStats({
      totalUsers: 124,
      totalProjects: 28,
      activeTeams: 15,
      pendingApprovals: 5
    });
  };

  useEffect(() => {
    fetchUsers();
    fetchProjects();
    fetchTeams();
    fetchMentors();
    fetchStats();
  }, []);

  // ---------------- User CRUD ----------------
  const handleAddUser = async () => {
    const name = window.prompt("Enter user name:");
    const email = window.prompt("Enter user email:");
    const role = window.prompt("Enter role (student/mentor):");
    const status = window.prompt("Enter status (active/pending):");
    if (!name || !email || !role || !status) return;

    const newUser = { id: users.length + 1, name, email, role, status, joinDate: new Date().toISOString().split('T')[0] };

    try {
      // backend POST request example:
      // await fetch('http://localhost:8080/api/users', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(newUser)
      // });

      setUsers(prev => [...prev, newUser]);
      alert("User added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error adding user");
    }
  };

  const handleEditUser = async (user) => {
    const name = window.prompt("Enter new name:", user.name);
    const email = window.prompt("Enter new email:", user.email);
    const role = window.prompt("Enter new role:", user.role);
    const status = window.prompt("Enter new status:", user.status);
    if (!name || !email || !role || !status) return;

    const updatedUser = { ...user, name, email, role, status };

    try {
      // backend PUT request example:
      // await fetch(`http://localhost:8080/api/users/${user.id}`, {
      //   method: 'PUT',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(updatedUser)
      // });

      setUsers(prev => prev.map(u => u.id === user.id ? updatedUser : u));
      alert("User updated successfully!");
    } catch (err) {
      console.error(err);
      alert("Error updating user");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      // backend DELETE request example:
      // await fetch(`http://localhost:8080/api/users/${id}`, { method: 'DELETE' });

      setUsers(prev => prev.filter(u => u.id !== id));
      alert("User deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Error deleting user");
    }
  };

  // ---------------- Project CRUD ----------------
  const handleDeleteProject = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      const res = await fetch(`http://localhost:8080/api/projects/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete project');
      alert('Project deleted successfully!');
      fetchProjects();
    } catch (err) {
      console.error(err);
      alert('Error deleting project');
    }
  };

  const handleEditProject = async (project) => {
    const newStatus = window.prompt('Enter new status (open/closed):', project.status);
    if (!newStatus) return;

    try {
      const res = await fetch(`http://localhost:8080/api/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...project, status: newStatus })
      });
      if (!res.ok) throw new Error('Failed to update project');
      alert('Project updated successfully!');
      fetchProjects();
    } catch (err) {
      console.error(err);
      alert('Error updating project');
    }
  };

  // ---------------- Mentor Approve/Reject ----------------
  const handleApprove = (id, type) => alert(`Approved ${type} with ID: ${id}`);
  const handleReject = (id, type) => alert(`Rejected ${type} with ID: ${id}`);

  // ---------------- Render Sections ----------------
  const renderDashboard = () => (
    <div className="dashboard-grid">
      <div className="stat-card"><h3>Total Users</h3><p className="stat-number">{stats.totalUsers}</p></div>
      <div className="stat-card"><h3>Projects</h3><p className="stat-number">{stats.totalProjects}</p></div>
      <div className="stat-card"><h3>Active Teams</h3><p className="stat-number">{stats.activeTeams}</p></div>
      <div className="stat-card"><h3>Pending Approvals</h3><p className="stat-number">{stats.pendingApprovals}</p></div>
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <ul>
          <li>New project submitted: "Blockchain Verification System"</li>
          <li>User registration: Alex Johnson</li>
          <li>Team "VR Pioneers" completed their project</li>
          <li>New mentor joined: Prof. Robert Kim</li>
        </ul>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="table-container">
      <button className="btn-add" onClick={handleAddUser}>Add User</button>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Join Date</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td><span className={`status-badge ${user.status}`}>{user.status}</span></td>
              <td>{user.joinDate}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEditUser(user)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDeleteUser(user.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderProjects = () => (
    <div className="table-container">
      <table>
        <thead>
          <tr><th>Title</th><th>Team Size</th><th>Deadline</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {projects.map(project => (
            <tr key={project.id}>
              <td>{project.title}</td>
              <td>{project.teamSize}</td>
              <td>{project.deadline}</td>
              <td>{project.status}</td>
              <td>
                <button className="btn-edit" onClick={() => handleEditProject(project)}>Edit</button>
                <button className="btn-delete" onClick={() => handleDeleteProject(project.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderTeams = () => (
    <div className="table-container">
      <table>
        <thead><tr><th>Team Name</th><th>Project</th><th>Members</th><th>Mentor</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>{teams.map(team => (
          <tr key={team.id}>
            <td>{team.name}</td>
            <td>{team.project}</td>
            <td>{team.members}</td>
            <td>{team.mentor}</td>
            <td><span className={`status-badge ${team.status}`}>{team.status}</span></td>
            <td><button className="btn-view">View</button><button className="btn-edit">Edit</button></td>
          </tr>
        ))}</tbody>
      </table>
    </div>
  );

  const renderMentors = () => (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Department</th><th>Projects</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {mentors.map(mentor => (
            <tr key={mentor.id}>
              <td>{mentor.name}</td>
              <td>{mentor.department}</td>
              <td>{mentor.projects}</td>
              <td><span className={`status-badge ${mentor.status}`}>{mentor.status}</span></td>
              <td>
                <button className="btn-approve" onClick={() => handleApprove(mentor.id, 'mentor')}>Approve</button>
                <button className="btn-reject" onClick={() => handleReject(mentor.id, 'mentor')}>Reject</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // ---------------- Main Render ----------------
  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <div className="tabs">
        <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>Dashboard</button>
        <button className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}>Users</button>
        <button className={activeTab === 'projects' ? 'active' : ''} onClick={() => setActiveTab('projects')}>Projects</button>
        <button className={activeTab === 'teams' ? 'active' : ''} onClick={() => setActiveTab('teams')}>Teams</button>
        <button className={activeTab === 'mentors' ? 'active' : ''} onClick={() => setActiveTab('mentors')}>Mentors</button>
      </div>
      <div className="tab-content">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'projects' && renderProjects()}
        {activeTab === 'teams' && renderTeams()}
        {activeTab === 'mentors' && renderMentors()}
      </div>
    </div>
  );
};

export default AdminDashboard;
