import React, { Fragment, useState } from 'react';
import { useParams } from 'react-router-dom';

// Optional: You can create simple header/footer components if you like
const Header = () => (
  <header style={{ padding: '20px', background: '#007bff', color: '#fff' }}>
    <h2>Code254 Courses</h2>
  </header>
);

const Footer = () => (
  <footer style={{ padding: '20px', background: '#333', color: '#fff', marginTop: '50px', textAlign: 'center' }}>
    © 2025 Code254. All rights reserved.
  </footer>
);

const IntroductionToComputers = () => {
  const { slug } = useParams(); // If you want to use dynamic routes later
  const [isVideoOpen, setVideoOpen] = useState(false);

  return (
    <Fragment>
      <Header />
      <main style={{ padding: '50px', maxWidth: '900px', margin: '0 auto' }}>
        <h1>Introduction to Computers</h1>
        <p>
          Welcome to the Introduction to Computers course! Learn the basics of computers, how they work, and start coding fun projects.
        </p>

        <h2>What You Will Learn:</h2>
        <ul>
          <li>Understanding computer hardware and software</li>
          <li>Introduction to programming concepts</li>
          <li>Hands-on projects with Scratch programming</li>
          <li>Basic problem-solving skills using code</li>
        </ul>

        <h2>Get Started:</h2>
        <p>
          Click on the lessons on the left or start exploring Scratch programming to create your first interactive project.
        </p>

        <div style={{ margin: '30px 0' }}>
          <button
            onClick={() => setVideoOpen(true)}
            style={{
              padding: '12px 25px',
              backgroundColor: '#ff6f61',
              color: '#fff',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            Watch Intro Video
          </button>
          {isVideoOpen && (
            <div style={{ marginTop: '20px' }}>
              <iframe
                width="100%"
                height="400"
                src="https://www.youtube.com/embed/7e90gBu4pas"
                title="Introduction Video"
                frameBorder="0"
                allowFullScreen
              ></iframe>
              <button
                onClick={() => setVideoOpen(false)}
                style={{ marginTop: '10px', padding: '8px 16px', cursor: 'pointer' }}
              >
                Close Video
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </Fragment>
  );
};

export default IntroductionToComputers;
