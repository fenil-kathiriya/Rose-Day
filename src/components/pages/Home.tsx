'use client';

import React from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingPetals from '../FloatingPetals';
import './pages.css';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <FloatingPetals />
      
      <div className="card-wrapper animate-fade-in">
        <h1 className="card-title">Happy Rose Day Baby</h1>
        
        <div className="card-image">
          👶
        </div>
        
        <p className="card-text">
          A rose for the person who makes my world more beautiful just by being in it 🌹
        </p>
        
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/memories')}
        >
          Open Memories
        </button>
      </div>
    </div>
  );
};

export default Home;
