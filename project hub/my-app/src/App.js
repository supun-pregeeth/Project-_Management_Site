import { BrowserRouter as Router } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Projects from './Pages/Projects';
import QandA from './Pages/Q&A';
import Resources from './Pages/Resources';
import Showcase from './Pages/Showcase';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Signin from './Pages/Signin';
import SignUp from "./Pages/SignUp";
import PostProject from './Pages/PostProject';
import JoinTeam from './Pages/JoinTeam';
import AdminDashboard from './Pages/Admin';
import "./App.css" 
import UserDashboard from './Pages/UserDashboard';



const App = () => {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/questions-and-answer" element={<QandA/>} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/showcase" element={<Showcase />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/postproject" element={<PostProject/>}/>
          <Route path="/jointeams" element={<JoinTeam/>}/>
          <Route path="/AdminDashboard" element={<AdminDashboard/>}/>
           <Route path="/dashboard" element={<UserDashboard/>}/>

        </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
