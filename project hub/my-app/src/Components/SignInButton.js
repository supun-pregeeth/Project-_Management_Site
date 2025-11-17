import {Link} from 'react-router-dom';
import '../Style/SignInButton.css';

const SignInButton = () => {
  return (
    <Link to="/signin" >
      <button className="sign-in-button">
        Sign In
      </button> 
    </Link>
  );
}

export default SignInButton;