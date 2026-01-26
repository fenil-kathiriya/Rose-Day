'use client';

import React from 'react';
import { useNavigate } from 'react-router-dom';
import FloatingPetals from '../FloatingPetals';
import './pages.css';

const Memories: React.FC = () => {
  const navigate = useNavigate();
  const images = [
    require('../../assets/images/fs1.jpg'),
    require('../../assets/images/fs2.jpg'),
    require('../../assets/images/fs3.jpg'),
    require('../../assets/images/fs4.jpg'),
    require('../../assets/images/fs5.jpg'),
  ];

  return (
    <div className="page-container">
      <FloatingPetals />
      
      <div className="card-wrapper animate-fade-in">
        <h1 className="card-title">Our Love Moments</h1>
        
        <div className="gallery-grid">
          {images.slice(0, 5).map((img, idx) => (
            <div key={idx} className="gallery-item">
              <img 
                src={img || "/placeholder.svg"} 
                alt={`Memory ${idx + 1}`}
                className="gallery-image"
              />
            </div>
          ))}
          <div className="gallery-item">
            <div className="gallery-placeholder">
              <span className="text-3xl">💑</span>
            </div>
          </div>
        </div>
        
        <button 
          className="btn btn-primary"
          onClick={() => navigate('/pick-rose')}
        >
          Pick a Gift
        </button>
      </div>
    </div>
  );
};

export default Memories;
