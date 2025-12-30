import React from 'react';
import ReactDOM from 'react-dom/client';
import LiquidBG from './src/LiquidBG.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <div style={{ 
      width: '100vw', 
      height: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      position: 'relative'
    }}>
      <LiquidBG />
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        textAlign: 'center',
        color: 'white',
        fontFamily: 'Arial, sans-serif'
      }}>
        <h1>Tu Nombre</h1>
        <p>Developer / Designer</p>
      </div>
    </div>
  </React.StrictMode>
);