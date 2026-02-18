import React from 'react';

const ContactModal = ({ onClose }) => (
  <div className="modal-overlay" onClick={(e) => { if(e.target.className.includes('overlay')) onClose() }}>
    <div className="modal-content">
      <div style={{display:'flex', justifyContent:'flex-end'}}>
         <button style={{background:'transparent', color:'#94a3b8', fontSize:24}} onClick={onClose}>✕</button>
      </div>
      <h2>👋 Let's Connect</h2>
      <p style={{color:'#94a3b8', margin:'10px 0'}}>Interested in sponsoring a card or reporting a bug?</p>
      <a href="mailto:xxx@gmail.com" className="email-btn">📩 Send me an Email</a>
      <div className="social-links">
          <a href="#!" className="social-link">Twitter / X</a>
          <a href="#!" className="social-link">GitHub</a>
      </div>
    </div>
  </div>
);

export default ContactModal;