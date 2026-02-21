import React from 'react';

function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2>About Me</h2>
        <img 
          src="https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-female-icon.png" 
          alt="Profile Picture" 
          className="profile-img" 
        />
        <p>
            Hi, I'm Nushrat Ara, a passionate student with experience in building responsive web applications.
          I love creating user-friendly designs and solving complex problems.
        </p>
      </div>
    </section>
  );
}

export default About;