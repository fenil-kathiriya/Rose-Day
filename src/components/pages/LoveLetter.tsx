'use client';

import React from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingPetals from '../FloatingPetals';
import './pages.css';

const LoveLetter: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      <FloatingPetals />
      
      <div className="card-wrapper animate-fade-in">
        <h1 className="card-title">From My Heart</h1>
        
        <div className="love-letter">
          <p className="letter-greeting">My Dearest,</p>
          
          <p className="letter-body">
            Just like a rose, your love fills my life with fragrance and color. 
            On this special day, I want to tell you that you are my most precious treasure.
          </p>
          
          <p className="letter-body">
            I promise to keep our love blooming forever.
          </p>
          
          <p className="letter-closing">
            Always Yours ❤️
          </p>
        </div>
        
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/final-message')}
        >
          One Final Note
        </button>
      </div>
    </div>
  );
};

export default LoveLetter;
