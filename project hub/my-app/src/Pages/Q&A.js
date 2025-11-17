// QandA.jsx
import React, { useState, useEffect } from 'react';
import '../Style/Q&A.css';

const QandA = () => {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAskForm, setShowAskForm] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    description: '',
    tags: ''
  });

  // Mock data - replace with actual API calls
  useEffect(() => {
    const mockQuestions = [
      {
        id: 1,
        title: 'How do I join a project team?',
        description: 'I\'m new to the platform and would like to know the process for joining an existing project team. What steps should I follow?',
        author: 'Alex Johnson',
        date: '2023-10-15',
        votes: 12,
        answers: 4,
        tags: ['getting-started', 'teams'],
        solved: true
      },
      {
        id: 2,
        title: 'What technologies are recommended for a beginner AI project?',
        description: 'I want to start an AI project but I\'m not sure which technologies or frameworks are best for beginners. Any suggestions?',
        author: 'Sarah Miller',
        date: '2023-10-14',
        votes: 8,
        answers: 3,
        tags: ['ai', 'beginner', 'technology'],
        solved: false
      },
      {
        id: 3,
        title: 'How can I find a mentor for my project?',
        description: 'My team has started working on a blockchain project but we need guidance. How does the mentor matching process work on this platform?',
        author: 'Mike Chen',
        date: '2023-10-13',
        votes: 15,
        answers: 6,
        tags: ['mentorship', 'guidance'],
        solved: true
      },
      {
        id: 4,
        title: 'What makes a good project proposal?',
        description: 'I want to submit a project idea but want to make sure it gets approved. What are the key elements of a strong project proposal?',
        author: 'Emma Wilson',
        date: '2023-10-12',
        votes: 5,
        answers: 2,
        tags: ['proposal', 'project-creation'],
        solved: false
      },
      {
        id: 5,
        title: 'Can I work on multiple projects at the same time?',
        description: 'I\'m interested in several projects but not sure if I can commit to more than one. What is the policy regarding multiple project participation?',
        author: 'David Kim',
        date: '2023-10-10',
        votes: 7,
        answers: 3,
        tags: ['participation', 'policy'],
        solved: true
      },
      {
        id: 6,
        title: 'How do I add team members to my project?',
        description: 'I created a project and now people want to join. How do I manage team members and assign roles?',
        author: 'Olivia Martinez',
        date: '2023-10-08',
        votes: 9,
        answers: 5,
        tags: ['team-management', 'projects'],
        solved: false
      }
    ];

    setQuestions(mockQuestions);
    setFilteredQuestions(mockQuestions);
  }, []);

  // Apply filters and search
  useEffect(() => {
    let result = questions;

    // Apply tab filter
    if (activeTab === 'solved') {
      result = result.filter(question => question.solved);
    } else if (activeTab === 'unsolved') {
      result = result.filter(question => !question.solved);
    }

    // Apply search term filter
    if (searchTerm) {
      result = result.filter(question => 
        question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        question.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        question.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredQuestions(result);
  }, [searchTerm, activeTab, questions]);

  const handleAskQuestion = () => {
    // In a real application, this would submit to your backend
    alert(`Question submitted: ${newQuestion.title}`);
    setShowAskForm(false);
    setNewQuestion({ title: '', description: '', tags: '' });
  };

  const handleVote = (id, direction) => {
    setQuestions(prevQuestions => 
      prevQuestions.map(question => 
        question.id === id 
          ? { ...question, votes: direction === 'up' ? question.votes + 1 : question.votes - 1 }
          : question
      )
    );
  };

  const popularTags = ['getting-started', 'teams', 'ai', 'mentorship', 'proposal', 'technology', 'blockchain', 'vr'];

  return (
    <div className="qanda-container">
      <header className="qanda-header">
        <h1>Community Q&A</h1>
        <p>Ask questions and get help from the university community</p>
      </header>

      <div className="qanda-controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search questions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="search-icon">🔍</span>
        </div>

        <button className="btn-ask" onClick={() => setShowAskForm(true)}>
          Ask Question
        </button>
      </div>

      <div className="qanda-content">
        <div className="sidebar">
          <div className="sidebar-section">
            <h3>Categories</h3>
            <ul className="category-list">
              <li 
                className={activeTab === 'all' ? 'active' : ''} 
                onClick={() => setActiveTab('all')}
              >
                All Questions
              </li>
              <li 
                className={activeTab === 'solved' ? 'active' : ''} 
                onClick={() => setActiveTab('solved')}
              >
                Solved
              </li>
              <li 
                className={activeTab === 'unsolved' ? 'active' : ''} 
                onClick={() => setActiveTab('unsolved')}
              >
                Unsolved
              </li>
            </ul>
          </div>

          <div className="sidebar-section">
            <h3>Popular Tags</h3>
            <div className="tags-container">
              {popularTags.map(tag => (
                <span 
                  key={tag} 
                  className="tag"
                  onClick={() => setSearchTerm(tag)}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>How to Ask</h3>
            <div className="how-to-ask">
              <p>• Be specific and clear in your question</p>
              <p>• Add relevant tags to help others find it</p>
              <p>• Check if your question hasn't been asked before</p>
            </div>
          </div>
        </div>

        <div className="questions-container">
          <div className="questions-header">
            <h2>{filteredQuestions.length} Questions</h2>
            <div className="sort-options">
              <span>Sort by: </span>
              <select>
                <option value="newest">Newest</option>
                <option value="votes">Most Votes</option>
                <option value="answers">Most Answers</option>
              </select>
            </div>
          </div>

          {filteredQuestions.length > 0 ? (
            filteredQuestions.map(question => (
              <div key={question.id} className="question-card">
                <div className="vote-section">
                  <button 
                    className="vote-btn"
                    onClick={() => handleVote(question.id, 'up')}
                  >
                    ▲
                  </button>
                  <span className="vote-count">{question.votes}</span>
                  <button 
                    className="vote-btn"
                    onClick={() => handleVote(question.id, 'down')}
                  >
                    ▼
                  </button>
                </div>

                <div className="question-content">
                  <h3 className="question-title">{question.title}</h3>
                  <p className="question-description">{question.description}</p>
                  
                  <div className="question-meta">
                    <div className="tags-container">
                      {question.tags.map(tag => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                    
                    <div className="meta-details">
                      <span className={`status ${question.solved ? 'solved' : 'unsolved'}`}>
                        {question.solved ? 'Solved' : 'Unsolved'}
                      </span>
                      <span className="answers">{question.answers} answers</span>
                      <span className="author">by {question.author}</span>
                      <span className="date">{question.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-questions">
              <h3>No questions found</h3>
              <p>Try adjusting your search or ask a new question</p>
            </div>
          )}
        </div>
      </div>

      {showAskForm && (
        <div className="modal-overlay">
          <div className="ask-modal">
            <h2>Ask a Question</h2>
            <div className="form-group">
              <label>Title</label>
              <input
                type="text"
                placeholder="Be specific and clear with your question"
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({...newQuestion, title: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Provide details about your question"
                rows="5"
                value={newQuestion.description}
                onChange={(e) => setNewQuestion({...newQuestion, description: e.target.value})}
              ></textarea>
            </div>
            
            <div className="form-group">
              <label>Tags</label>
              <input
                type="text"
                placeholder="Add tags separated by commas (e.g., ai, beginner, project)"
                value={newQuestion.tags}
                onChange={(e) => setNewQuestion({...newQuestion, tags: e.target.value})}
              />
            </div>
            
            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowAskForm(false)}>
                Cancel
              </button>
              <button 
                className="btn-submit" 
                onClick={handleAskQuestion}
                disabled={!newQuestion.title || !newQuestion.description}
              >
                Submit Question
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QandA;