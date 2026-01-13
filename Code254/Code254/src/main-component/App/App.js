import React from 'react';
import AllRoute from '../router';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  return (
    <div className="App" id="scrool">
      {/* All your app routes */}
      <AllRoute />

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/254745040360" // replace with your number
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp_button"
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          backgroundColor: '#25D366',
          color: '#fff',
          borderRadius: '50%',
          width: '60px',
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          zIndex: 1000,
          cursor: 'pointer',
        }}
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      {/* Toast notifications */}
      <ToastContainer />
    </div>
  );
};

export default App;
