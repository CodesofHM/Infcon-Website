import React from 'react';
import './LoadingScreen.css';
import loadingGif from '../Images/q2nHllPpEV.gif';

const LoadingScreen = () => {
  return (
    <div className="loading-screen">
      <div className="loading-container">
        <img 
          src={loadingGif} 
          alt="Loading..." 
          className="loading-gif"
        />
      </div>
    </div>
  );
};

export default LoadingScreen; 