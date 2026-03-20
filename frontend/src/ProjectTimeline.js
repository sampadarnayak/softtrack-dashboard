import React from 'react';
import './ProjectTimeline.css';

const milestones = ["Requirement", "Design", "Coding", "Testing", "Delivery"];

function ProjectTimeline({ currentStep }) {
  return (
    <div className="timeline-container">
      {milestones.map((milestone, index) => (
        <div key={index} className="timeline-step">
          <div className={`circle ${index <= currentStep ? 'active' : ''}`}>{index + 1}</div>
          <p className="label">{milestone}</p>
          {index < milestones.length - 1 && <div className="line" />}
        </div>
      ))}
    </div>
  );
}

export default ProjectTimeline;
