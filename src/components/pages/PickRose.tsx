'use client';

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingPetals from '../FloatingPetals';
import './pages.css';

const PickRose: React.FC = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<number | null>(null);
  const [showMessage, setShowMessage] = useState(false);

  const messages = [
    "This rose holds the secret to eternal love...",
    "You found the rose of destiny...",
    "This rose whispers your name in the wind...",
  ];

  const handleRoseClick = (index: number) => {
    setSelected(index);
    setShowMessage(true);
  };

  const handleContinue = () => {
    navigate('/love-letter');
  };

  return (
    <div className="page-container">
      <FloatingPetals />
      
      <div className="card-wrapper animate-fade-in">
        <h1 className="card-title">Pick a Rose</h1>
        
        <p className="card-text">One of these roses holds a secret message...</p>
        
        <div className="roses-container">
          {[0, 1, 2].map((idx) => (
            <button
              key={idx}
              className={`rose-button ${selected === idx ? 'selected' : ''}`}
              onClick={() => handleRoseClick(idx)}
            >
              🌹
            </button>
          ))}
        </div>
        
        {showMessage && selected !== null && (
          <div className="secret-message animate-fade-in">
            <p>{messages[selected]}</p>
          </div>
        )}
        
        {showMessage && (
          <button 
            className="btn btn-primary"
            onClick={handleContinue}
          >
            Continue
          </button>
        )}
      </div>
    </div>
  );
};

export default PickRose;
