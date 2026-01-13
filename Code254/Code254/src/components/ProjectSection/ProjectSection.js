import React from 'react';
import { Link } from "react-router-dom";
import { Pagination, A11y } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';

const VideoTestimonials = [
    { videoSrc: 'https://www.youtube.com/embed/3SsK-cxlj_w', name: 'Amani K.', age: '12', message: 'I built my first robot at Code254!' },
    { videoSrc: 'https://www.youtube.com/embed/dQw4w9WgXcQ', name: 'Jayden M.', age: '11', message: 'Learning Scratch coding at Code254 helped me create my first interactive game!' },
    { videoSrc: 'https://www.youtube.com/embed/3SsK-cxlj_w', name: 'Lina T.', age: '13', message: 'At Code254, I made a Python game and shared it with friends!' },
    { videoSrc: 'https://www.youtube.com/embed/dQw4w9WgXcQ', name: 'Samuel N.', age: '14', message: 'I learned web development at Code254 and built my first portfolio website!' },
    { videoSrc: 'https://www.youtube.com/embed/3SsK-cxlj_w', name: 'Faith A.', age: '12', message: 'Robotics workshops at Code254 taught me teamwork and coding skills!' },
];

const ProjectSection = () => {
    const ClickHandler = () => window.scrollTo(10, 0);

    return (
        <section className="portfolio_section xb-hidden section_space pb-0">
            <div className="container">
                <div className="heading_block text-center">
                    <h2 className="heading_text">Code254 Voices</h2>
                    <p className="heading_description mb-0">
                        Watch what our young learners have to say about coding, robotics, and creating awesome projects at Code254!
                    </p>
                </div>
            </div>

            <div className="portfolio_carousel mt-3"> {/* reduced top margin */}
                <Swiper
                    modules={[Pagination, A11y]}
                    slidesPerView={3}
                    centeredSlides={false}
                    loop={false}
                    spaceBetween={10}
                    allowTouchMove={true}
                    pagination={{ clickable: true }}
                    speed={500}
                    breakpoints={{
                        320: { slidesPerView: 1, spaceBetween: 6 },
                        640: { slidesPerView: 1, spaceBetween: 6 },
                        768: { slidesPerView: 2, spaceBetween: 8 },
                        1025: { slidesPerView: 3, spaceBetween: 10 },
                    }}
                >
                    {VideoTestimonials.map((video, index) => (
                        <SwiperSlide key={index}>
                            <div 
                                className="portfolio_block"
                                style={{
                                    width: '100%',
                                    margin: '0 auto',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    height: '600px', // slightly reduced
                                }}
                            >
                                <div className="portfolio_image" style={{ flex: 1 }}>
                                    <div 
                                        className="portfolio_image_wrap bg-light"
                                        style={{
                                            position: 'relative',
                                            width: '100%',
                                            height: '100%',
                                            borderRadius: '8px',
                                            overflow: 'hidden',
                                        }}
                                    >
                                        <iframe
                                            src={video.videoSrc}
                                            title={`Video testimonial by ${video.name}`}
                                            style={{
                                                position: 'absolute',
                                                top: 0,
                                                left: 0,
                                                width: '100%',
                                                height: '100%',
                                            }}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                        ></iframe>
                                    </div>
                                </div>
                                <div className="portfolio_content text-center mt-2">
                                    <h3 className="portfolio_title">{video.name}, Age {video.age}</h3>
                                    <p className="category_list">{video.message}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="container text-center mt-2"> {/* reduced margin top */}
                <div className="btns_group">
                    <Link onClick={ClickHandler} className="btn btn-primary" to="/portfolio">
                        <span className="btn_label" data-text="Back Their Dreams">Back Their Dreams</span>
                        <span className="btn_icon">
                            <i className="fa-solid fa-arrow-up-right"></i>
                        </span>
                    </Link>
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .portfolio_block {
                        height: 250px !important; // smaller height for mobile
                    }
                }
            `}</style>
        </section>
    );
}

export default ProjectSection;
