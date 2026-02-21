import React from 'react';

function Projects() {
  const projects = [
    { title: 'Project 1', description: 'A responsive e-commerce site.', link: '#' },
    { title: 'Project 2', description: 'A task management app.', link: '#' },
    { title: 'Project 3', description: 'A portfolio website (this one!).', link: '#' },
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;