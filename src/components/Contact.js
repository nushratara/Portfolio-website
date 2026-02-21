import React from 'react';

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2>Contact</h2>
        <form className="contact-form">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" required></textarea>
          <button type="submit">Send</button>
        </form>
        
        {/* Your Email and LinkedIn - Replace with your info */}
        <p style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          Email: nushratara42@gmail.com | GitHub: https://github.com/nushratara
        </p>
      </div>
    </section>
  );
}

export default Contact;



