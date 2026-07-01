import React from 'react';
import { useTheme } from '../utils/ThemeContext';

const Logo = ({ size = 60, showText = true }) => {
  const { isDarkMode } = useTheme();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ 
        height: size,
        width: size,
        overflow: 'hidden',
        position: 'relative',
        borderRadius: '50%'
      }}>
        <img 
          src={isDarkMode ? "/Logo Dark.png" : "/Logo light.jpeg"} 
          alt="Cogniverse Icon" 
          style={{ 
            height: size * 1.8, 
            position: 'absolute',
            top: '-10%', 
            left: '-35%',
            objectFit: 'contain'
          }} 
        />
      </div>

      {showText && (
        <h2 className="logo-text" style={{ fontSize: size * 0.6, margin: 0, whiteSpace: 'nowrap' }}>
          <span style={{ color: 'var(--text-primary)' }}>Cogni</span><span>Verse</span>
        </h2>
      )}
    </div>
  );
};

export default Logo;
