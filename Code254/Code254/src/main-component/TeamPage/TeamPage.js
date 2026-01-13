import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Teams from '../../api/team';
import Header from '../../components/header/Header';
import PageTitle from '../../components/pagetitle/PageTitle';
import Scrollbar from '../../components/scrollbar/scrollbar';
import Footer from '../../components/footer/Footer';
import CtaSection from '../../components/CtaSection/CtaSection';
import tImg from '../../images//team/team_cartoon_image.webp';
import sImg1 from '../../images/icons/icon_facebook.svg';
import sImg2 from '../../images/icons/icon_twitter_x.svg';
import sImg3 from '../../images/icons/icon_linkedin.svg';
import sImg4 from '../../images/icons/icon_instagram.svg';

const TeamPage = () => {

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <Fragment>
            <Header />
            <main className="page_content about-page">
                <PageTitle 
                    pageTitle={'Code254 Team'} 
                    pagesub={'Meet the Fun Teachers'} 
                    pageTop={'Our Team'} 
                />

                {/* About Section */}
                <section className="about_section section_space bg-light">
                    <div className="container">
                        <div className="row align-items-center justify-content-lg-between">
                            <div className="col-lg-6 order-lg-last">
                                <div className="team_cartoon_image">
                                    <img src={tImg} alt="Code254 Cartoon Team" />
                                </div>
                            </div>

                            <div className="col-lg-5">
                                <div className="about_content">
                                    <div className="heading_block">
                                        <h2 className="heading_text">
                                            Meet the Code254 Teaching Team
                                        </h2>
                                        <p className="heading_description mb-0">
                                            At Code254, our teachers love helping kids and beginners learn about computers, coding, and technology in a fun and easy way. 
                                            They guide you step by step, cheer you on, and help you build cool things while learning.
                                        </p>
                                    </div>

                                    {/* WhatsApp Button */}
                                    <a
                                        href="https://wa.me/254745040360?text=Hello%20I%20want%20to%20know%20more%20about%20Code254"
                                        target="Hi there! , I'm interested in learning more about Code254. Can you provide me with more information?"
                                        rel="noopener noreferrer"
                                        className="btn whatsapp-about-btn mt-3"
                                    >
                                        <i className="fa-brands fa-whatsapp me-2"></i>
                                        Chat with a Teacher
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Team Section */}
                <section className="team_section section_space">
                    <div className="container">
                        <div className="heading_block text-center">
                            <h2 className="heading_text mb-0">
                                Our Fun & Friendly Tech Teachers
                            </h2>
                        </div>

                        <div className="row">
                            {Teams.slice(0, 6).map((team, tm) => (
                                <div className="col-lg-4 col-md-6 col-sm-6" key={tm}>
                                    <div className="team_block">
                                        <div className="team_member_image">
                                            <Link 
                                                onClick={ClickHandler} 
                                                className="image_wrap" 
                                                aria-label="Team Details Button" 
                                                to={`/team-single/${team.slug}`}
                                            >
                                                <img src={team.tImg} alt={team.name} />
                                                <i className="fa-solid fa-arrow-up-right"></i>
                                            </Link>
                                        </div>

                                        <div className="team_member_info">
                                            <h3 className="team_member_name">
                                                <Link onClick={ClickHandler} to={`/team-single/${team.slug}`}>
                                                    {team.name}
                                                </Link>
                                            </h3>
                                            <h4 className="team_member_designation">
                                                {team.title}
                                            </h4>

                                            <ul className="social_icons_block unordered_list justify-content-center">
                                                <li>
                                                    <Link onClick={ClickHandler} to={`/team-single/${team.slug}`}>
                                                        <img src={sImg1} alt="Facebook" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link onClick={ClickHandler} to={`/team-single/${team.slug}`}>
                                                        <img src={sImg2} alt="Twitter X" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link onClick={ClickHandler} to={`/team-single/${team.slug}`}>
                                                        <img src={sImg3} alt="LinkedIn" />
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link onClick={ClickHandler} to={`/team-single/${team.slug}`}>
                                                        <img src={sImg4} alt="Instagram" />
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <CtaSection />
            <Footer />
            

            {/* Styles for WhatsApp button */}
           <style>{`
.whatsapp-about-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 14px 26px;
    background: linear-gradient(135deg, #25D366, #128C7E);
    color: #fff;
    font-weight: 700;
    font-size: 17px;
    border-radius: 50px;
    text-decoration: none;
    transition: transform 0.3s, box-shadow 0.3s, background 0.5s;
    position: relative;
    overflow: hidden;
    outline: none; /* Remove blue focus outline */
}

.whatsapp-about-btn:focus {
    outline: none; /* Extra safety */
}

.whatsapp-about-btn::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%);
    transform: rotate(45deg);
    transition: all 0.5s;
}

.whatsapp-about-btn:hover::before {
    top: -30%;
    left: -30%;
}

.whatsapp-about-btn:hover {
    transform: scale(1.1) translateY(-2px);
    box-shadow: 0 10px 25px rgba(0,0,0,0.35);
    background: linear-gradient(135deg, #1ed760, #0e7b5f);
}

.whatsapp-about-btn i {
    font-size: 22px;
    animation: bounce 2s infinite;
}

@keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
}
`}</style>

        </Fragment>
    )
};

export default TeamPage;
