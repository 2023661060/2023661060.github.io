import React from 'react';
import { Link } from 'react-router-dom';

function ProfileCard({ lion }) {
  return (
    <Link to={`/lions/${lion.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className={`card ${lion.isMe ? 'highlight' : ''}`}>
        <div className="image-wrapper">
          <img src={lion.img} className="card-image" alt={lion.name} />
          {lion.tech && lion.tech.length > 0 && (
            <span className="badge">{lion.tech[0]}</span>
          )}
        </div>
        <div className="card-text">
          <h1>{lion.name}</h1>
          <p className="role">{lion.role}</p>
          <p className="summary">{lion.summary}</p>
        </div>
      </div>
    </Link>
  );
}

export default ProfileCard;