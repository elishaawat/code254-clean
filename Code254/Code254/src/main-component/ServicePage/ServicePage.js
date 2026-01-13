import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import srImg from '../../images/services/service_image_8.png';
import ServiceSection from '../../components/ServiceSection/ServiceSection';
import WhyUs from '../AboutUsPage/WhyUs';

const ServicePage = () => {

    const ClickHandler = () => {
        window.scrollTo(0, 0);
    };

    return (
        <Fragment>

            {/* 🌈 CSS for fun, fully moving kid-coding elements */}
            <style>{`
                .about_section {
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(135deg, #e9f7ff 0%, #fff7e9 100%);
                }

                /* FLOATING CIRCLES */
                .about_section::before,
                .about_section::after {
                    content: "";
                    position: absolute;
                    width: 280px;
                    height: 280px;
                    border-radius: 50%;
                    filter: blur(50px);
                    animation: floaty 12s infinite ease-in-out;
                    z-index: 0;
                }
                .about_section::before { top: -80px; left: -100px; background: radial-gradient(circle, rgba(255,183,77,0.5) 0%, rgba(255,193,7,0.15) 70%); }
                .about_section::after { bottom: -100px; right: -80px; background: radial-gradient(circle, rgba(66,165,245,0.45) 0%, rgba(33,150,243,0.15) 70%); }

                .about_section .shape {
                    position: absolute;
                    border-radius: 20px;
                    opacity: 0.25;
                    animation: dance 8s infinite linear;
                    filter: blur(8px);
                    z-index: 0;
                }
                .about_section .shape:nth-child(1) { width: 120px; height: 120px; top: 10%; left: 15%; background: #ff9f1c; }
                .about_section .shape:nth-child(2) { width: 100px; height: 100px; bottom: 12%; right: 20%; background: #2ec4b6; }
                .about_section .shape:nth-child(3) { width: 140px; height: 140px; top: 40%; right: 10%; background: #e71d36; }

                @keyframes floaty { 0%,100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(40px) scale(1.1); } }
                @keyframes dance { 0% { transform: rotate(0deg) translateX(0); } 50% { transform: rotate(15deg) translateX(25px); } 100% { transform: rotate(0deg) translateX(0); } }

                /* CODING SYMBOLS + RANDOM MOTION */
                .code-symbol, .lang-name {
                    position: absolute;
                    font-weight: bold;
                    pointer-events: none;
                    z-index: 0;
                    filter: blur(2px);
                    opacity: 0.25;
                    animation: randomMove linear infinite, pop 5s infinite ease-in-out;
                }

                @keyframes pop { 0%,100% { transform: scale(1); } 50% { transform: scale(1.15); } }

                /* Each symbol moves differently */
                .code-symbol:nth-child(4) { top: 10%; left: 5%; color: #ff6f91; font-size: 30px; animation-name: move1, pop; animation-duration: 20s, 5s; }
                .code-symbol:nth-child(5) { top: 50%; left: 70%; color: #6a4c93; font-size: 40px; animation-name: move2, pop; animation-duration: 22s, 5s; }
                .code-symbol:nth-child(6) { top: 75%; left: 30%; color: #f9c74f; font-size: 35px; animation-name: move3, pop; animation-duration: 25s, 5s; }
                .code-symbol:nth-child(7) { top: 20%; left: 80%; color: #2ec4b6; font-size: 28px; animation-name: move4, pop; animation-duration: 18s, 5s; }
                .code-symbol:nth-child(8) { top: 60%; left: 25%; color: #ff9f1c; font-size: 32px; animation-name: move5, pop; animation-duration: 21s, 5s; }

                .lang-name:nth-child(9) { top: 20%; left: 25%; color: #ff6f91; font-size: 28px; animation-name: move6, pop; animation-duration: 16s, 5s; }
                .lang-name:nth-child(10) { top: 60%; left: 10%; color: #6a4c93; font-size: 32px; animation-name: move7, pop; animation-duration: 19s, 5s; }
                .lang-name:nth-child(11) { top: 35%; left: 70%; color: #f9c74f; font-size: 26px; animation-name: move8, pop; animation-duration: 15s, 5s; }
                .lang-name:nth-child(12) { top: 80%; left: 50%; color: #2ec4b6; font-size: 30px; animation-name: move9, pop; animation-duration: 17s, 5s; }
                .lang-name:nth-child(13) { top: 45%; left: 40%; color: #ff9f1c; font-size: 34px; animation-name: move10, pop; animation-duration: 14s, 5s; }
                .lang-name:nth-child(14) { top: 10%; left: 60%; color: #e71d36; font-size: 28px; animation-name: move11, pop; animation-duration: 16s, 5s; }
                .lang-name:nth-child(15) { top: 30%; left: 50%; color: #ff6f91; font-size: 30px; animation-name: move12, pop; animation-duration: 18s, 5s; }
                .lang-name:nth-child(16) { top: 55%; left: 60%; color: #2ec4b6; font-size: 26px; animation-name: move13, pop; animation-duration: 14s, 5s; }
                .lang-name:nth-child(17) { top: 25%; left: 80%; color: #f9c74f; font-size: 28px; animation-name: move14, pop; animation-duration: 17s, 5s; }

                /* RANDOM MOTION KEYFRAMES */
                @keyframes move1 { 0%{transform:translate(0,0)}25%{transform:translate(20px,30px)}50%{transform:translate(-30px,20px)}75%{transform:translate(10px,-25px)}100%{transform:translate(0,0)} }
                @keyframes move2 { 0%{transform:translate(0,0)}25%{transform:translate(-40px,25px)}50%{transform:translate(30px,-20px)}75%{transform:translate(-10px,30px)}100%{transform:translate(0,0)} }
                @keyframes move3 { 0%{transform:translate(0,0)}25%{transform:translate(25px,-30px)}50%{transform:translate(-20px,25px)}75%{transform:translate(30px,10px)}100%{transform:translate(0,0)} }
                @keyframes move4 { 0%{transform:translate(0,0)}25%{transform:translate(-20px,15px)}50%{transform:translate(15px,-25px)}75%{transform:translate(-30px,20px)}100%{transform:translate(0,0)} }
                @keyframes move5 { 0%{transform:translate(0,0)}25%{transform:translate(30px,-20px)}50%{transform:translate(-15px,30px)}75%{transform:translate(20px,-15px)}100%{transform:translate(0,0)} }
                @keyframes move6 { 0%{transform:translate(0,0)}25%{transform:translate(-15px,25px)}50%{transform:translate(20px,-20px)}75%{transform:translate(-25px,15px)}100%{transform:translate(0,0)} }
                @keyframes move7 { 0%{transform:translate(0,0)}25%{transform:translate(20px,-15px)}50%{transform:translate(-10px,20px)}75%{transform:translate(25px,-10px)}100%{transform:translate(0,0)} }
                @keyframes move8 { 0%{transform:translate(0,0)}25%{transform:translate(-20px,30px)}50%{transform:translate(15px,-25px)}75%{transform:translate(-10px,20px)}100%{transform:translate(0,0)} }
                @keyframes move9 { 0%{transform:translate(0,0)}25%{transform:translate(30px,-20px)}50%{transform:translate(-25px,15px)}75%{transform:translate(10px,-25px)}100%{transform:translate(0,0)} }
                @keyframes move10 { 0%{transform:translate(0,0)}25%{transform:translate(-15px,20px)}50%{transform:translate(20px,-15px)}75%{transform:translate(-20px,10px)}100%{transform:translate(0,0)} }
                @keyframes move11 { 0%{transform:translate(0,0)}25%{transform:translate(25px,-25px)}50%{transform:translate(-15px,20px)}75%{transform:translate(15px,-10px)}100%{transform:translate(0,0)} }
                @keyframes move12 { 0%{transform:translate(0,0)}25%{transform:translate(-20px,15px)}50%{transform:translate(20px,-20px)}75%{transform:translate(-10px,25px)}100%{transform:translate(0,0)} }
                @keyframes move13 { 0%{transform:translate(0,0)}25%{transform:translate(15px,-15px)}50%{transform:translate(-25px,20px)}75%{transform:translate(10px,-20px)}100%{transform:translate(0,0)} }
                @keyframes move14 { 0%{transform:translate(0,0)}25%{transform:translate(-25px,10px)}50%{transform:translate(20px,-25px)}75%{transform:translate(-15px,20px)}100%{transform:translate(0,0)} }

                .about_content { position: relative; z-index: 1; }
            `}</style>

            <Header />

            <main className="page_content about-page">
                <PageTitle pageTitle={'Our Programs'} pageTop={'Code254'} />

                <section className="about_section section_space bg-light">

                    {/* FLOATING SHAPES */}
                    <div className="shape"></div>
                    <div className="shape"></div>
                    <div className="shape"></div>

                    {/* CODING SYMBOLS */}
                    <div className="code-symbol">{'{ }'}</div>
                    <div className="code-symbol">{'< />'}</div>
                    <div className="code-symbol">{'();'}</div>
                    <div className="code-symbol">{'[]'}</div>
                    <div className="code-symbol">{'!='}</div>
                    <div className="code-symbol">{'//'}</div>

                    {/* LANGUAGE & FUN WORDS */}
                    <div className="lang-name">HTML</div>
                    <div className="lang-name">CSS</div>
                    <div className="lang-name">JavaScript</div>
                    <div className="lang-name">Python</div>
                    <div className="lang-name">GhettoCode</div>
                    <div className="lang-name">BugBusters</div>
                    <div className="lang-name">React</div>
                    <div className="lang-name">Node</div>
                    <div className="lang-name">AI</div>

                    <div className="container">
                        <div className="row align-items-center justify-content-lg-between">

                            <div className="col-lg-5 order-lg-last">
                                <div className="team_cartoon_image">
                                    <img src={srImg} alt="Kids Learning Coding" />
                                </div>
                            </div>

                            <div className="col-lg-5">
                                <div className="about_content">
                                    <div className="heading_block">
                                        <h2 className="heading_text">
                                            Learn,<br /> Create & Have Fun!
                                        </h2>

                                        <p className="heading_description mb-0">
                                            Join Code254 programs to explore coding, robotics, game development,
                                            and design in a fun, interactive way. Perfect for kids and young learners
                                            who love to create and experiment!
                                        </p>
                                    </div>

                                    <Link onClick={ClickHandler} to={'/service'} className="btn btn_code254">
                                        <span className="btn_label" data-text="Join a Program">Join a Program</span>
                                        <span className="btn_icon">
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </span>
                                    </Link>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                <ServiceSection />
                <div className="pt-130"></div>
                <WhyUs />
            </main>

            <CtaSection />
            <Footer />
            <Scrollbar />
        </Fragment>
    );
};

export default ServicePage;
