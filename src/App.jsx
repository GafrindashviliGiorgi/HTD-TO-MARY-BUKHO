import React, { useState, useEffect } from 'react';
import './App.css';
import Confetti from 'react-confetti';
import friend1 from './friend1.png';
import friend2 from './friend2.png';
import friend3 from './friend3.png';
import friend4 from './friend4.png';








const Birthday = () => {
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const [showConfetti, setShowConfetti] = useState(true);
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });



const photos = [friend3, friend2, friend1, friend4];

  const rockSongs = [
    '/sounds/Rock.mp3',
  ];
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const audio = new Audio(rockSongs[currentSongIndex]);

  const colors = ['#FF5733', '#33FF57', '#3357FF', '#F3FF33', '#FF33F3'];
  const [currentColor, setCurrentColor] = useState(colors[0]);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const colorInterval = setInterval(() => {
      setCurrentColor(colors[Math.floor(Math.random() * colors.length)]);
    }, 3000);

    return () => clearInterval(colorInterval);
  }, []);

  useEffect(() => {
    if (audioPlaying) {
      audio.play();
      audio.onended = () => {
        setCurrentSongIndex((prev) => (prev + 1) % rockSongs.length);
      };
    }

    return () => {
      audio.pause();
    };
  }, [audioPlaying, currentSongIndex]);

  const toggleMusic = () => {
    setAudioPlaying(!audioPlaying);
    setShowConfetti(!showConfetti);
  };

  const nextPhoto = () => {
    setCurrentPhotoIndex((prevIndex) => 
      prevIndex === photos.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevPhoto = () => {
    setCurrentPhotoIndex((prevIndex) => 
      prevIndex === 0 ? photos.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="birthday-container" style={{ '--accent-color': currentColor }}>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
      )}

      <header className="rock-header">
        <h1 className="title-animation">გილოცავ 17-ე დაბადების დღეს!</h1>
        <h2 className="subtitle-animation">🤘🤘🤘</h2>
      </header>
      
      <div className="photo-gallery">
        <button className="nav-button" onClick={prevPhoto}>
          <span className="button-icon">◄</span>
        </button>
        
        <div className="photo-container">
          <img 
            src={photos[currentPhotoIndex]} 
            alt="დაბადების დღე" 
            className="birthday-photo photo-animation"
            key={currentPhotoIndex}
          />
          <div className="photo-frame"></div>
        </div>
        
        <button className="nav-button" onClick={nextPhoto}>
          <span className="button-icon">►</span>
        </button>
      </div>
      
      <div className="music-controls">
        <button 
          onClick={toggleMusic} 
          className="rock-button pulse-animation"
        >
          {audioPlaying ? '🔊 მუსიკა ჩართულია!' : '🎸 როკის ჩართვა!'}
        </button>
      </div>
      

      
      <footer className="rock-footer">
        <p>© {new Date().getFullYear()} - შექმნილია სიყვარულით ♥</p>
      </footer>
    </div>
  );
};

export default Birthday;