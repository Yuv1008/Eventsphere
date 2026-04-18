import React from 'react';

export default function CinematicBackground({ videoUrl, overlayColor = 'rgba(12, 12, 12, 0.6)' }) {
  return (
    <div className="cinematic-container">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="cinematic-video"
      >
        <source src={videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-celebration-at-a-champagne-party-4361-large.mp4"} type="video/mp4" />
      </video>
      <div 
        className="cinematic-overlay"
        style={{ backgroundColor: overlayColor }}
      />
      
      <style jsx>{`
        .cinematic-container {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
        }
        .cinematic-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: brightness(0.5);
          transform: scale(1.05); /* Prevent blurred edges */
        }
        .cinematic-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, rgba(12, 12, 12, 0.4) 0%, rgba(12, 12, 12, 0.8) 100%);
        }
      `}</style>
    </div>
  );
}
