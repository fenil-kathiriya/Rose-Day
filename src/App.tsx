import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './components/pages/Home';
import Memories from './components/pages/Memories';
import PickRose from './components/pages/PickRose';
import LoveLetter from './components/pages/LoveLetter';
import FinalMessage from './components/pages/FinalMessage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/memories" element={<Memories />} />
        <Route path="/pick-rose" element={<PickRose />} />
        <Route path="/love-letter" element={<LoveLetter />} />
        <Route path="/final-message" element={<FinalMessage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
