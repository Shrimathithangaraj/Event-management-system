import React, { useState } from 'react';
import './Register.css'; // Don't forget to create this CSS file for styling!

function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Registration successful! Welcome to Pearl Event Management.');
    // Here, you would typically handle registration logic (e.g., API call)
  };

  return (
    <div className="register-container">
      <h1 className="register-title">Register for Pearl Event Management</h1>

      <form onSubmit={handleSubmit} className="register-form">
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
          <label htmlFor="email" className="form-label">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

        <button type="submit" className="register-btn">Register</button>
      </form>

      <div className="register-footer">
        <p>Already have an account? <a href="/login" className="login-link">Login</a></p>
      </div>
    </div>
  );
}

export default Register;
