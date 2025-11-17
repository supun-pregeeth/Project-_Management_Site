import { Link } from 'react-router-dom';
import '../Style/Navbar.css';
import SigninButton from '../Components/SignInButton';



const Navbar = () => {
  return (
    <nav className="navbar">
        <ul className="navbar-list">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/questions-and-answer">Q&A</Link></li>
          <li><Link to="/resources">Resources</Link></li>
          <li><Link to="/showcase">Showcase</Link></li>
          <li>
            <SigninButton/>
          </li>
        </ul>
    </nav>
  );
};

export default Navbar;
