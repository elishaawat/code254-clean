import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import about1 from '../../images/about/about_image_9.png'
import ModalVideo from 'react-modal-video'
import '../../../node_modules/react-modal-video/scss/modal-video.scss';
import Bg from '../../images/shapes/bg_pattern_2.svg'  // Add your background image

const About = () => {

    const [isOpen, setOpen] = useState(false)

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <div>

            {/* Hero Section */}
            

            {/* About Section */}
            <section className="about_section section_space">
                <div className="container">
                    <div className="row align-items-center justify-content-lg-between">
                        <div className="col-lg-6">
                            <div className="about_image_1">
                                <img src={about1} alt="Code254 - About" />
                            </div>
                        </div>

                        <div className="col-lg-5">
                            <div className="about_content">
                                <div className="heading_block">
                                    <h2 className="heading_text">
                                        Empowering the Next Generation Through Digital Skills
                                    </h2>

                                    <p className="heading_description mb-0">
                                        At Code254, our mission is simple, <br/> 
                                        make coding accessible, enjoyable, and meaningful for every learner across Kenya.
                                        We believe that when students gain tech skills early, they unlock opportunities that can shape their future and uplift communities.
                                    </p>
                                </div>

                                <ul className="icon_list unordered_list_block mb-5">
                                    <li>
                                        <span className="icon_list_icon">
                                            <i className="fa-solid fa-circle fa-fw"></i>
                                        </span>
                                        <span className="icon_list_text">
                                            Grow your business the right way.
                                        </span>
                                    </li>
                                    <li>
                                        <span className="icon_list_icon">
                                            <i className="fa-solid fa-circle fa-fw"></i>
                                        </span>
                                        <span className="icon_list_text">
                                            Let business growth help your business grow.
                                        </span>
                                    </li>
                                    <li>
                                        <span className="icon_list_icon">
                                            <i className="fa-solid fa-circle fa-fw"></i>
                                        </span>
                                        <span className="icon_list_text">
                                            Helping you to get better.
                                        </span>
                                    </li>
                                </ul>

                                <ul className="btns_group unordered_list p-0 justify-content-start">
                                    <li>
                                        <Link onClick={ClickHandler} to="/pricing" className="btn">
                                            <span className="btn_label" data-text="Get Started">Get Started</span>
                                            <span className="btn_icon">
                                                <i className="fa-solid fa-arrow-up-right"></i>
                                            </span>
                                        </Link>
                                    </li>

                                    <li>
                                        <button className="video_btn" onClick={() => setOpen(true)}>
                                            <span className="btn_icon">
                                                <i className="fa-solid fa-play"></i>
                                            </span>
                                            <span className="btn_label">How We Work</span>
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <ModalVideo
                    channel='youtube'
                    autoplay
                    isOpen={isOpen}
                    videoId="#"
                    onClose={() => setOpen(false)}
                />
            </section>

        </div>
    )
}

export default About;
