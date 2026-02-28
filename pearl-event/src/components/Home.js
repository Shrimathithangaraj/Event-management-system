import React from 'react';

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to Pearl Event Management</h1>
      <p>Your go-to platform for managing events effortlessly. Register or log in to start planning your next event!</p>
      <img
        src="https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1050&q=80"
        alt="Event Management"
         style={{ width: '1200px', height: '600px' }} 
        className="home-image"
      />
    </div>
  );
}

export default Home;
