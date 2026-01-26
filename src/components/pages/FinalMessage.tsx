'use client';

import React from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingPetals from '../FloatingPetals';
import './pages.css';

const FinalMessage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <FloatingPetals />
      
      <div className="card-wrapper animate-fade-in">
        <h1 className="card-title">I Love You</h1>
        
        <div className="card-image">
          😻
        </div>
        
        <p className="card-text">
          Thank you for being my constant bloom. Wishing you a day as beautiful as your smile.
        </p>
        
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/')}
        >
          Happy Rose Day Once Again
        </button>
      </div>
    </div>
  );
};

export default FinalMessage;
