import React from 'react';

function Skills() {
  const skills = ['React', 'JavaScript', 'CSS', 'HTML', 'Node.js', 'Git'];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;