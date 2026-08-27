import React from 'react';
import './StudentCard.css';

const StudentCard = ({ student, onDelete }) => {
  return (
    <article className="student-card">
      <div className="card-top">
        <span className="roll-badge">Roll #{student.rollNo}</span>
        <button 
          className="delete-icon-btn" 
          onClick={() => onDelete(student.id)} 
          title="Delete Student"
        >
          &times;
        </button>
      </div>

      <div className="student-info">
        <h3 className="student-name">{student.name}</h3>
        
        <div className="info-row">
          <span className="info-label">Father's Name:</span>
          <span className="info-val">{student.fatherName}</span>
        </div>

        <div className="info-row">
          <span className="info-label">Course:</span>
          <span className="info-val">{student.course}</span>
        </div>

        <div className="info-row">
          <span className="info-label">Batch:</span>
          <span className="info-val">{student.batch}</span>
        </div>
      </div>
    </article>
  );
};

export default StudentCard;