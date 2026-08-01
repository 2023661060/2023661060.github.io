import { useState, useEffect } from 'react';
import { INITIAL_LIONS } from '../data/lions';

export function useLions() {
  const [lions, setLions] = useState(INITIAL_LIONS);
  const [status, setStatus] = useState("준비 완료");
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [lastRequest, setLastRequest] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    role: 'Frontend',
    tech: '',
    summary: '',
    intro: '',
    email: '',
    phone: ''
  });

  const resetForm = () => {
    setFormData({ name: '', role: 'Frontend', tech: '', summary: '', intro: '', email: '', phone: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isFormVisible) {
        setIsFormVisible(false);
        resetForm();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFormVisible]);

  const transformUserData = (user) => ({
    id: user.login.uuid || Date.now() + Math.random(),
    name: `${user.name.first} ${user.name.last}`,
    role: ["Frontend", "Backend", "Design"][Math.floor(Math.random() * 3)],
    tech: ["React", "Vue", "Node.js", "Spring", "Figma", "TypeScript"].sort(() => 0.5 - Math.random()).slice(0, 2),
    summary: "외부 API에서 온 랜덤 사자입니다.",
    intro: `안녕하세요! 만나서 반갑습니다. 제 이메일은 ${user.email}입니다.`,
    email: user.email,
    phone: user.phone,
    isMe: false,
    img: user.picture.large
  });

  const fillRandomData = async () => {
    setStatus("불러오는 중...");
    try {
      const res = await fetch("https://randomuser.me/api/?nat=us,gb,ca,au,nz");
      if (!res.ok) throw new Error("API Failure");
      const data = await res.json();
      const user = data.results[0];

      setFormData({
        name: `${user.name.first} ${user.name.last}`,
        role: ["Frontend", "Backend", "Design"][Math.floor(Math.random() * 3)],
        tech: "React, JavaScript",
        summary: "API에서 가져온 한줄 소개입니다.",
        intro: "반갑습니다! 자동 완성된 자기소개 내용입니다.",
        email: user.email,
        phone: user.phone
      });
      setStatus("완료!");
      setTimeout(() => setStatus("준비 완료"), 1000);
    } catch (e) {
      setStatus("실패");
      setLastRequest(() => fillRandomData);
    }
  };

  const addRandomLions = async (count) => {
    setStatus("불러오는 중...");
    try {
      const res = await fetch(`https://randomuser.me/api/?results=${count}&nat=us,gb,ca,au,nz`);
      if (!res.ok) throw new Error("API Failure");
      const data = await res.json();
      const newLions = data.results.map(transformUserData);

      setLions(prev => [...newLions, ...prev]);
      setStatus("완료!");
      setTimeout(() => setStatus("준비 완료"), 1000);
    } catch (e) {
      setStatus("실패");
      setLastRequest(() => () => addRandomLions(count));
    }
  };

  const refreshAllLions = async () => {
    const totalTargetCount = lions.length;
    const meCards = lions.filter(l => l.isMe);
    const neededRandomCount = totalTargetCount - meCards.length;
    
    setStatus("불러오는 중...");
    try {
      if (neededRandomCount > 0) {
        const res = await fetch(`https://randomuser.me/api/?results=${neededRandomCount}&nat=us,gb,ca,au,nz`);
        if (!res.ok) throw new Error("API Network Failure");
        const data = await res.json();
        const newLions = data.results.map(transformUserData);
        
        setLions([...meCards, ...newLions]);
      } else {
        setLions([...meCards]);
      }
      setStatus("완료!");
      setTimeout(() => setStatus("준비 완료"), 1200);
    } catch (e) {
      setStatus("실패");
      setLastRequest(() => refreshAllLions);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (
      !formData.name.trim() ||
      !formData.tech.trim() ||
      !formData.summary.trim() ||
      !formData.intro.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      alert("모든 필드를 입력해야 등록할 수 있습니다!");
      return;
    }

    const newLion = {
      ...formData,
      id: Date.now(),
      tech: formData.tech.split(',').map(t => t.trim()).filter(Boolean),
      isMe: false,
      img: "/lion.jpg"
    };

    setLions(prev => [newLion, ...prev]);
    setIsFormVisible(false);
    resetForm();
  };

  const deleteLastLion = () => {
    setLions(prev => prev.slice(0, -1));
  };

  const retryLastRequest = () => {
    if (lastRequest) {
      lastRequest();
    }
  };

  const handleCancelForm = () => {
    setIsFormVisible(false);
    resetForm();
  };

  return {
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
  };
}