import React from 'react';
import './Card.css';

const Card = ({ title, children, action, className = '' }) => {
  return (
    <div className={`card ${className}`}>
      {title && (
        <div className="card-header d-flex justify-content-between align-items-center">
          <h3 className="m-0">{title}</h3>
          {action && <div className="card-action">{action}</div>}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  );
};

export default Card;

