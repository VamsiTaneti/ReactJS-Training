import React,{useState} from 'react';
import './styles.css';

export default function LightDarkTheme() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark' : 'light'}`}> 
      <div className="card">
        <h2>{isDarkMode ? 'Dark Mode 🌙' : 'Light Mode ☀️'}</h2>
        <p>
          Click the button below to switch the color theme of the entire page.
        </p>
        <button className="theme-btn" onClick={toggleTheme}>
          Switch to {isDarkMode ? 'Light' : 'Dark'} Theme
        </button>
      </div>
    </div>
  );
}
