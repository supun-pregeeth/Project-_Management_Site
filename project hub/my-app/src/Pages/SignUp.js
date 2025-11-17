import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../Style/SignIn.css";

const SignUp = () => {
  const navigate = useNavigate(); // Initialize navigate

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault(); // prevent page reload

    if (!name || !email || !password) {
      return alert("Please fill all fields");
    }

    try {
      const response = await fetch("http://localhost:8080/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok) {
        console.log("Signup success:", data);
        alert("User registered successfully!");
         // Redirect to admin dashboard
      } else {
        const msg = data.error || data.message || response.statusText;
        console.warn("Signup failed:", msg);
        alert("Error: " + msg);
      }
    } catch (err) {
      console.error("Network or unexpected error:", err);
      alert("Signup failed due to a network error.");
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-box">
        <h2>Sign Up</h2>
        <form onSubmit={handleSignup}>
          <div className="input-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn">Sign Up</button>
        </form>

        <div className="signup">
          Already have an account? <Link to="/signin">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
