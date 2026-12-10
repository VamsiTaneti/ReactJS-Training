import React,{useState} from 'react';
import './styles.css';

export default function ScrollProgressIndicator() {
  const [progress, setProgress] = useState(0);
  
  const handleScroll = (e) => {
    const box = e.target;
    const scrolled = (box.scrollTop / (box.scrollHeight - box.clientHeight)) * 100;
    setProgress(Math.round(scrolled)); 
  };

  return (
    <div className="container">
      <h2>Simple Scroll Indicator: {progress}%</h2>
      <div className="bar-background">
        <div className="bar-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="scroll-box" onScroll={handleScroll}>
        <p>Start scrolling down inside this box...</p>
        <p>Keep scrolling...</p>
        <p>Almost halfway there...</p>
        <p>You are past the middle!</p>
        <p>Keep going...</p>
        <p>Almost at the bottom...</p>
        <p>You reached 100%! 🎉</p>
      </div>
    </div>
  );
}
