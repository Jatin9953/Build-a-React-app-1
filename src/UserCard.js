// src/UserCard.js
import React from 'react';

function UserCard({ name, profession, location, role }) {
  
  // Generate a cool avatar
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;

  return (
    <div className={`card ${role}`}>
      <div className="card-header">
        <img src={avatarUrl} alt="avatar" className="avatar" />
      </div>
      
      <div className="card-body">
        <span className="tag">{role.toUpperCase()}</span>
        <h3>{name}</h3>
        <p className="job">{profession}</p>
        <p className="location">📍 {location}</p>
        <button>View Profile</button>
      </div>
    </div>
  );
}

export default UserCard;