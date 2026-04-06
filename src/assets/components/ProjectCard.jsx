import React from 'react';

function ProjectCard({ titulo, descricao, link }) {
  return (
    <div className="project-card">
      <div className="project-img">
        <i className="fas fa-code fa-4x"></i>
      </div>
      <div className="project-info">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        {link && link !== '#' && (
          <a href={link} target="_blank" rel="noopener noreferrer" className="project-link">
            Ver projeto <i className="fas fa-arrow-right"></i>
          </a>
        )}
      </div>
    </div>
  );
}

export default ProjectCard;