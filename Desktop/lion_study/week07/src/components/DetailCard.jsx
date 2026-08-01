import React from 'react';

const DetailCard = ({ lion }) => {
  return (
    <div className="detail-card">
      <header>
        <h2>{lion.name}</h2>
        <p className="role">{lion.role}</p>
        <p className="club">LIKELION</p>
      </header>
      <article>
        <h3>자기소개</h3>
        <p>{lion.intro}</p>
      </article>
      <article>
        <h3>관심 기술</h3>
        <ul>
          {lion.tech.map((t, idx) => (
            <li key={idx}>{t}</li>
          ))}
        </ul>
      </article>
      <article>
        <h3>연락처</h3>
        <ul>
          <li>Email: {lion.email}</li>
          <li>Phone: {lion.phone}</li>
        </ul>
      </article>
    </div>
  );
};

export default DetailCard;