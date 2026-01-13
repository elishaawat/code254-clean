import React, { Fragment, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Footer from '../../components/footer/Footer';
import aImg from '../../images/about/about_image_3.png';
import aImg2 from '../../images/about/about_image_4.png';
import Bg from '../../images/shapes/bg_pattern_2.svg'; // Hero background
import ModalVideo from 'react-modal-video';

import PolicySection from './Policy';
import FeaturesSection from '../../components/FeaturesSection/FeaturesSection';
import TeamSection from '../../components/TeamSection/TeamSection';
import CtaSection from '../../components/CtaSection/CtaSection';

// Updated WhyUs section
const WhyUs = () => {
  const items = [
    {
      icon: 'fa-solid fa-laptop-code',
      title: 'Hands-On Learning',
      description: 'Kids actively code and build real projects to gain practical skills.',
    },
    {
      icon: 'fa-solid fa-robot',
      title: 'Robotics Fun',
      description: 'Engaging robotics challenges spark creativity and curiosity.',
    },
    {
      icon: 'fa-solid fa-lightbulb',
      title: 'Problem Solving',
      description: 'Projects are designed to strengthen critical thinking and problem solving.',
    },
    {
      icon: 'fa-solid fa-users',
      title: 'Team Collaboration',
      description: 'Kids learn to work together, communicate, and present their ideas.',
    },
  ];

  return (
    <section className="why_us_section section_space bg-light">
      <div className="container">
        <div className="heading_block text-center mb-5">
          <h2 className="heading_text">Why Kids Love Code254</h2>
          <p className="heading_description mb-0">
            Our approach to teaching makes learning tech fun, creative, and rewarding.
          </p>
        </div>

        <div className="row" style={{ display: 'flex', flexWrap: 'wrap' }}>
          {items.map((item, index) => (
            <div className="col-lg-3 col-md-6 mb-4" key={index} style={{ display: 'flex' }}>
              <div
                className="why_us_card"
                style={{
                  background: '#fff',
                  borderRadius: '10px',
                  padding: '30px',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
                  textAlign: 'center',
                  flex: 1, // ensures equal height
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div className="icon mb-3" style={{ fontSize: '2.5rem', color: '#ff7b00' }}>
                  <i className={item.icon}></i>
                </div>
                <h5 style={{ fontWeight: '600', marginBottom: '10px' }}>{item.title}</h5>
                <p style={{ flexGrow: 1 }}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutUsPage = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <Fragment>
      <Header />

      {/* Hero Section */}
      <section
        className="hero_section text-center section_space"
        style={{
          backgroundImage: `url(${Bg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          padding: '200px 0 80px 0',
        }}
      >
        <div className="container">
          <h1
            style={{
              fontSize: '3rem',
              fontWeight: '700',
              color: '#0a2540',
              marginBottom: '20px',
              lineHeight: '1.2',
            }}
          >
            About us
          </h1>
          <p
            style={{
              fontSize: '1.3rem',
              color: '#1a1a1a',
              maxWidth: '700px',
              margin: '0 auto 30px auto',
            }}
          >
            At <strong>Code254</strong>, we make coding, robotics, and tech{' '}
            <strong>fun, exciting, and practical</strong>. Build real projects,
            gain skills, and have fun while learning!
          </p>
          
        </div>
      </section>

      <main className="page_content about-page">
        <PageTitle pageTitle="About Us" />

        <section className="intro_about_section section_space bg-light">
          <div className="intro_about_content">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-lg-8">
                  <div className="image_wrap">
                    <img src={aImg} alt="Code254 - About" />
                  </div>
                </div>

                <div className="col-lg-4">
                  <div className="image_wrap position-relative">
                    <img src={aImg2} alt="Code254 - About" />
                    <button
                      className="video_btn ripple_effect"
                      onClick={() => setOpen(true)}
                    >
                      <span className="btn_icon">
                        <i className="fa-solid fa-play"></i>
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="heading_block mb-0">
              <div className="row justify-content-lg-between">
                <div className="col-lg-4">
                  <h2 className="heading_text mb-0">
                    We Provide You Flexible Services
                  </h2>
                </div>
                <div className="col-lg-6">
                  <p className="heading_description mb-0">
                    At Code254, we focus on making technology fun, exciting, and practical for every learner. 
Our hands-on approach helps young coders, innovators, and problem-solvers in underserved communities 
build real projects, gain valuable skills, and unleash their creativity. We guide every step, making 
learning accessible, collaborative, and full of discovery.

                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
          <WhyUs />
          <TeamSection />
        <FeaturesSection />
        <CtaSection />
      </main>

      <Footer />
      

      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="7e90gBu4pas"
        onClose={() => setOpen(false)}
      />
    </Fragment>
  );
};

export default AboutUsPage;
