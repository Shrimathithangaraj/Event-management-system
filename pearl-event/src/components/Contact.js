import React, { useState } from 'react';
import './Contact.css'; // Make sure to create this CSS file

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
    setFormData({ name: '', email: '', message: '' });
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="contact-container">
      <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1050&q=80" 
      alt="Conference"
       style={{ width: '800px', height: '400px' }} 
      className="banner-image"
      />

      <h1 className="title">Contact Us</h1>

      <div className="contact-info">
        <p>Email: <a href="mailto:contact@pearlevents.com">contact@pearlevents.com</a></p>
        <p>Phone: +91-98765-43210</p>
        <p>Office: 2nd Floor, Event Plaza, MG Road, Hyderabad, India</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label>
          Name:
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Message:
          <textarea
            name="message"
            required
            rows="4"
            value={formData.message}
            onChange={handleChange}
          ></textarea>
        </label>

        <button type="submit">Send Message</button>
      </form>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Message Sent!</h2>
            <p>Thank you for contacting Pearl Events. We’ll get back to you shortly.</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Contact;
