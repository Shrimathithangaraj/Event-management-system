import React, { useState } from 'react';
import './Login.css'; // Don't forget to create this CSS file for styling!

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Login successful! Welcome to Pearl Event Management.');
    // You can add your login logic here (e.g., authentication API)
  };

  return (
    <div className="login-container">
      <h1 className="login-title">Login to Pearl Event Management</h1>

      <form onSubmit={handleSubmit} className="login-form">
        <div className="form-group">
          <label htmlFor="username" className="form-label">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password" className="form-label">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="form-input"
          />
        </div>

        <button type="submit" className="login-btn">Login</button>
      </form>

      <div className="login-footer">
        <p>Don't have an account? <a href="/signup" className="signup-link">Sign Up</a></p>
      </div>
    </div>
  );
}

export default Login;
