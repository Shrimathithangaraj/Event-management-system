import React from 'react';

// Sample default team data (can be replaced via props)
const defaultTeam = [
  {
    name: 'Ayesha Khan',
    role: 'Event Coordinator',
    image: 'https://images.unsplash.com/photo-1549921296-3a6b2f996b63?auto=format&fit=crop&w=1050&q=80', // Online image URL for Ayesha
  },
  {
    name: 'Ravi Sharma',
    role: 'Logistics Manager',
    image: 'https://images.unsplash.com/photo-1549921296-3a6b2f996b63?auto=format&fit=crop&w=1050&q=80', // Online image URL for Ravi
  },
  {
    name: 'Meera Patel',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1549921296-3a6b2f996b63?auto=format&fit=crop&w=1050&q=80', // Online image URL for Meera
  },
   {
    name: 'Patel Sharma',
    role: 'Assistant Manager',
    image: 'https://images.unsplash.com/photo-1549921296-3a6b2f996b63?auto=format&fit=crop&w=1050&q=80', // Online image URL for Meera
  },
];

function About({ team = defaultTeam }) {
  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '24px', color: 'black', textAlign: 'center' }}>
        About Pearl Events
      </h1>

      <p style={{ color: '#4A4A4A', fontSize: '1.125rem', lineHeight: '1.75', marginBottom: '40px', textAlign: 'center' }}>
        At <strong>Pearl Event Management</strong>,Welcome to The Pearl Event Groups — where your vision becomes our mission. We are a premier event management company dedicated to designing and executing unforgettable experiences for every occasion. From elegant weddings and corporate galas to intimate gatherings and large-scale celebrations, we bring creativity, precision, and passion to every event we touch.
        <br /><br />
        Our talented team ensures that every event is flawlessly executed and uniquely memorable.
        <br /><br />
        Our Promise
        At The Pearl Event Groups, we do not just plan events — we create experiences. Whether you're celebrating love, launching a product, or bringing people together for a cause, we are here to make it extraordinary. With a personal approach and a commitment to excellence, we aim to exceed expectations every time.
      <br />Let us make your next event a story worth telling.<br />
      </p>

      <h2 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '16px', color: 'black', textAlign: 'center' }}>
        Meet Our Team
      </h2>

      <div style={{ display: 'grid', gap: '32px', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {team.map((member, index) => (
          <div
            key={index}
            style={{
              backgroundColor: "#82f6ee",
              boxShadow: '0 4px 8px rgba(211, 49, 49, 0.1)',
              borderRadius: '20px',
              padding: '16px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1050&q=80"
              alt={member.name}
              style={{
                width: '100px',
                height: '100px',
                borderRadius: '100%',
                marginBottom: '20px',
                objectFit: 'cover',
              }}
            />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#4A4A4A' }}>
              {member.name}
            </h3>
            <p style={{ color: '#4D4D4F', fontWeight: '500' }}>
              {member.role}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
