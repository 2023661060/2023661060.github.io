import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function LionDetailPage({ lions }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // URL Params id와 데이터 id 타입 동기화 비교
  const lion = lions.find((l) => String(l.id) === String(id));

  if (!lion) {
    return (
      <main>
        <div className="empty-state">
          <h2>존재하지 않는 아기사자입니다 🦁</h2>
          <button className="top-bar-btn" onClick={() => navigate('/')}>
            목록으로 돌아가기
          </button>
        </div>
      </main>
    );
  }

  return (
    <main>
      <div className="top-bar">
        <button className="top-bar-btn" onClick={() => navigate(-1)}>
          ← 뒤로 가기
        </button>
        <button className="top-bar-btn" onClick={() => navigate('/')}>
          목록 페이지로
        </button>
      </div>

      <div className="detail-list">
        <div className="detail-card">
          <header>
            <h2>{lion.name}</h2>
            <p className="role">{lion.role}</p>
            <p className="club">LIKELION</p>
          </header>
          <article>
            <h3>자기소개</h3>
            <p>{lion.intro || lion.summary}</p>
          </article>
          <article>
            <h3>관심 기술</h3>
            <ul>
              {Array.isArray(lion.tech) ? (
                lion.tech.map((t, idx) => <li key={idx}>{t}</li>)
              ) : (
                <li>{lion.tech}</li>
              )}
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
      </div>
    </main>
  );
}

export default LionDetailPage;