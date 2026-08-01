import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProfileCard from '../components/ProfileCard';
import { filterAndSortLions } from '../utils/filterLions';

function LionListPage({
  lions,
  status,
  isFormVisible,
  setIsFormVisible,
  formData,
  handleInputChange,
  fillRandomData,
  addRandomLions,
  refreshAllLions,
  handleSubmit,
  deleteLastLion,
  retryLastRequest,
  handleCancelForm
}) {
  const [searchParams, setSearchParams] = useSearchParams();

  // URL 쿼리 스트링 추출 (없을 경우 기본값 지정)
  const part = searchParams.get('part') || 'all';
  const sort = searchParams.get('sort') || 'newest';
  const search = searchParams.get('search') || '';

  // 쿼리 스트링 업데이트 헬퍼 함수
  const updateQueryParam = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (!value || value === 'all' || (key === 'sort' && value === 'newest')) {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const isLoading = status === "불러오는 중...";
  const filteredLions = filterAndSortLions(lions, { part, search, sort });

  return (
    <main>
      {/* 상단 액션 버튼 영역 */}
      <div className="top-bar">
        <button className="top-bar-btn" onClick={() => setIsFormVisible(!isFormVisible)} disabled={isLoading}>
          {isFormVisible ? "닫기" : "아기사자 추가"}
        </button>
        <button className="top-bar-btn" onClick={deleteLastLion} disabled={isLoading}>마지막 아기사자 삭제</button>
        <span id="count">총 {filteredLions.length}명</span>
      </div>

      <div className="top-bar second">
        <button className="top-bar-btn" onClick={() => addRandomLions(1)} disabled={isLoading}>랜덤 1명 추가</button>
        <button className="top-bar-btn" onClick={() => addRandomLions(5)} disabled={isLoading}>랜덤 5명 추가</button>
        <button className="top-bar-btn" onClick={refreshAllLions} disabled={isLoading}>전체 새로고침</button>
        
        <span id="status" style={{ marginRight: '10px' }}>{status}</span>
        {status === "실패" && (
          <button className="top-bar-btn retry-btn" onClick={retryLastRequest}>
            🔄 재시도
          </button>
        )}
      </div>

      {/* 입력 폼 영역 */}
      <section className={`form-box ${isFormVisible ? 'show' : ''}`}>
        <div className="form-header">
          <h2>내용을 입력해주세요</h2>
          <button type="button" className="top-bar-btn" onClick={fillRandomData} disabled={isLoading}>랜덤 값 채우기</button>
        </div>

        <form id="memberForm" onSubmit={handleSubmit}>
          <div className="input-grid">
            <div className="option-item">
              <label>이름</label>
              <input type="text" name="name" placeholder="예: @@아기사자" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="option-item">
              <label>파트</label>
              <select name="role" value={formData.role} onChange={handleInputChange}>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
              </select>
            </div>

            <div className="option-item">
              <label>관심 기술</label>
              <input type="text" name="tech" placeholder="All: JavaScript, React, HTML/CSS" value={formData.tech} onChange={handleInputChange} />
            </div>
            <div className="option-item">
              <label>한 줄 소개</label>
              <input type="text" name="summary" placeholder="예: 7주차 React Router 연습 중!" value={formData.summary} onChange={handleInputChange} />
            </div>

            <div className="option-item full-width">
              <label>자기소개</label>
              <textarea name="intro" placeholder="자기소개를 입력해주세요." value={formData.intro} onChange={handleInputChange}></textarea>
            </div>

            <div className="option-item">
              <label>Email</label>
              <input type="email" name="email" placeholder="lion@example.com" value={formData.email} onChange={handleInputChange} />
            </div>
            <div className="option-item">
              <label>Phone</label>
              <input type="text" name="phone" placeholder="010-1234-5678" value={formData.phone} onChange={handleInputChange} />
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="top-bar-btn" onClick={handleCancelForm}>취소</button>
            <button type="submit" className="top-bar-btn submit-btn">등록하기</button>
          </div>
        </form>
      </section>

      {/* 보기 옵션 (URL SearchParams 연동) */}
      <div className="options-bar">
        <div className="option-item">
          <label>파트</label>
          <select value={part} onChange={(e) => updateQueryParam('part', e.target.value)}>
            <option value="all">전체</option>
            <option value="Frontend">Frontend</option>
            <option value="Backend">Backend</option>
            <option value="Design">Design</option>
          </select>
        </div>
        <div className="option-item">
          <label>정렬</label>
          <select value={sort} onChange={(e) => updateQueryParam('sort', e.target.value)}>
            <option value="newest">최신추가순</option>
            <option value="name">이름순</option>
          </select>
        </div>
        <div className="option-item">
          <label>검색</label>
          <input
            type="text"
            placeholder="이름으로 검색"
            value={search}
            onChange={(e) => updateQueryParam('search', e.target.value)}
          />
        </div>
      </div>

      {/* 요약 카드 목록 */}
      {filteredLions.length === 0 ? (
        <div className="empty-state">
          🦁 조건에 맞는 아기사자가 없습니다. 다른 조건으로 검색해보세어흥!
        </div>
      ) : (
        <section className="card-list">
          {filteredLions.map((lion) => (
            <ProfileCard key={lion.id} lion={lion} />
          ))}
        </section>
      )}
    </main>
  );
}

export default LionListPage;