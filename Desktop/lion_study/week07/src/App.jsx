import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { useLions } from './hooks/useLions';
import LionListPage from './pages/LionListPage';
import LionDetailPage from './pages/LionDetailPage';

function App() {
  const lionState = useLions();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LionListPage {...lionState} />} />
        <Route path="/lions/:id" element={<LionDetailPage lions={lionState.lions} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;