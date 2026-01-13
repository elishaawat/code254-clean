import React, { Fragment } from 'react';
import Header from '../../components/header/Header';
import Footer from '../../components/footer/Footer';
import Scrollbar from '../../components/scrollbar/scrollbar';
import CtaSection from '../../components/CtaSection/CtaSection';
import Bg from '../../images/shapes/bg_pattern_2.svg';
import icon from '../../images/icons/icon_check_3.svg';
import { Link } from "react-router-dom";

const WhatWeDoPage = () => {

    const features = [
        "Hands-on Coding Projects",
        "Robotics & Electronics",
        "App & Web Development",
        "Creative Problem Solving",
        "Step-by-Step Mentorship",
        "Teamwork & Collaboration",
        "Project Presentation Skills",
        "Continuous Guidance & Feedback"
    ];

    // Using placeholder images to avoid compilation errors
    const portfolioImages = [
        { src: 'https://via.placeholder.com/400x300?text=Project+1', title: "Robotics Fun Project" },
        { src: 'https://via.placeholder.com/400x300?text=Project+2', title: "Interactive Coding App" },
        { src: 'https://via.placeholder.com/400x300?text=Project+3', title: "Creative Tech Workshop" }
    ];

    const reasons = [
        "Expert Mentors Guiding Every Step",
        "Hands-On, Practical Learning",
        "Projects That Build Real Skills",
        "Fun, Engaging, and Creative Environment"
    ];

    return (
        <Fragment>
            <Header />
            <main className="page_content">

                

                {/* Our Mission */}
                <section className="section_space bg-light">
                    <div className="container text-center">
                        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '20px' }}>Our Mission</h2>
                        <p style={{ fontSize: '1.1rem', color: '#333', maxWidth: '700px', margin: '0 auto' }}>
                            We empower learners to <strong>think creatively, solve problems, and gain hands-on skills</strong> in coding, robotics, and tech. Our approach is interactive, practical, and always exciting.
                        </p>
                    </div>
                </section>

                {/* What We Do */}
                <section className="section_space">
                    <div className="container">
                        <h2 className="text-center" style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '40px' }}>What We Do</h2>
                        <div className="row">
                            {features.map((feature, idx) => (
                                <div className="col-md-6 col-lg-3 mb-4" key={idx}>
                                    <div className="feature_card p-4 text-center" 
                                        style={{ 
                                            borderRadius: '15px', 
                                            background: 'linear-gradient(135deg, #ffe6e6, #fff3f0)', 
                                            boxShadow: '0 8px 15px rgba(0,0,0,0.1)',
                                            transition: 'transform 0.3s, box-shadow 0.3s', 
                                            cursor: 'pointer'
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.transform = 'translateY(-10px)';
                                            e.currentTarget.style.boxShadow = '0 15px 25px rgba(0,0,0,0.2)';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)';
                                        }}
                                    >
                                        <img src={icon} alt="icon" style={{ width: '40px', marginBottom: '15px' }} />
                                        <h5 style={{ fontWeight: '600', color: '#0a2540' }}>{feature}</h5>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Portfolio / Projects */}
                <section className="section_space bg-light">
                    <div className="container">
                        <h2 className="text-center mb-5" style={{ fontSize: '2rem', fontWeight: '700' }}>Our Projects</h2>
                        <div className="row">
                            {portfolioImages.map((proj, idx) => (
                                <div className="col-md-4 mb-4" key={idx}>
                                    <div className="portfolio_card" 
                                        style={{ borderRadius: '12px', overflow: 'hidden', boxShadow: '0 10px 20px rgba(0,0,0,0.1)', cursor: 'pointer', transition: 'transform 0.3s' }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                    >
                                        <img src={proj.src} alt={proj.title} style={{ width: '100%', display: 'block' }} />
                                        <div style={{ padding: '15px', backgroundColor: '#fff' }}>
                                            <h5 style={{ fontWeight: '600', color: '#0a2540' }}>{proj.title}</h5>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How We Work */}
                <section className="section_space">
                    <div className="container text-center">
                        <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '20px' }}>How We Work</h2>
                        <p style={{ fontSize: '1.1rem', color: '#333', maxWidth: '700px', margin: '0 auto 30px auto' }}>
                            Through interactive lessons, real projects, and mentorship, learners gain <strong>confidence, creativity, and real skills</strong>. Every project is designed to make learning fun, hands-on, and meaningful.
                        </p>
                        <Link to="/contact" style={{
                            padding: '12px 30px',
                            background: '#ff7b00',
                            color: '#fff',
                            borderRadius: '6px',
                            fontWeight: '600',
                            textDecoration: 'none'
                        }}>
                            Start Learning Today
                        </Link>
                    </div>
                </section>

                {/* Why Choose Us */}
                <section className="section_space bg-light">
                    <div className="container">
                        <h2 className="text-center" style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '30px' }}>Why Choose Code254</h2>
                        <div className="row justify-content-center">
                            {reasons.map((reason, i) => (
                                <div className="col-md-6 col-lg-3 mb-4" key={i}>
                                    <div className="reason_card p-3 text-center" style={{ borderRadius: '12px', backgroundColor: '#fff8f0', boxShadow: '0 5px 15px rgba(0,0,0,0.1)', transition: 'transform 0.3s' }}
                                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
                                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                                    >
                                        <img src={icon} alt="Check" style={{ width: '30px', marginBottom: '12px' }} />
                                        <p style={{ fontWeight: '500', color: '#0a2540' }}>{reason}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <CtaSection />

            </main>
            <Footer />
            <Scrollbar />
        </Fragment>
    )
}

export default WhatWeDoPage;
