// src/pages/Login.jsx
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // Adjust path
import './Login.css'; // Your styles

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock login logic (replace with API call)
    if (email && password) {
      login({ email }); // Pass user data
      navigate('/home'); // Redirect to main app
    } else {
      alert('Please enter valid credentials');
    }
  };

  return (
    <div className="login-container">
      <h1>FITNESS TRAINER</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p>Login with Social Accounts</p>
      <div className="social-buttons">
        {/* Mock social buttons; integrate real auth if needed */}
        <button>Facebook</button>
        <button>Twitter</button>
        <button>Google</button>
      </div>
      <p>New Member? <a href="/signup">Signup</a></p> {/* Add Signup page later */}
    </div>
  );
};

export default Login;