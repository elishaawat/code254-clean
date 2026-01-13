import React from 'react';
import tImg1 from '../../images/avatar/avatar_4.svg'
import tImg2 from '../../images/avatar/avatar_6.svg'
import tImg3 from '../../images/avatar/avatar_5.svg'
import tImg4 from '../../images/avatar/avatar_7.svg'
import Bg from '../../images/shapes/bg_pattern_2.svg'
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry"

const testimonial = [
    {
        id: '01',
        tImg: tImg1,
        Title: 'Code254 Made Coding Fun!',
        Des: "I always wanted to build robots but didn’t know how. Code254 made it super easy and exciting. I built my first robot and felt awesome!",
        Name: 'Dan Bellini',
        sub: 'Alumni Student',
    },
    {
        id: '02',
        tImg: tImg2,
        Title: 'Best Place to Learn!',
        Des: "Learning here is so much fun! The lessons are cool, the mentors are amazing, and I’m already making projects I never imagined!",
        Name: 'Stacy Maria',
        sub: 'Student',
    },
    {
        id: '03',
        tImg: tImg3,
        Title: 'I Love Teaching Here!',
        Des: "Our students grow so fast! Seeing them turn ideas into real projects makes teaching super rewarding. Code254 makes learning coding exciting!",
        Name: 'Elisha Awat',
        sub: 'Tutor at Code254',
    },
    {
        id: '04',
        tImg: tImg4,
        Title: 'Happy Parents, Happy Kids!',
        Des: "My child loves learning here! The teachers are patient and supportive. Code254 gave my child confidence and excitement for tech!",
        Name: 'Mama Tamisha',
        sub: 'Mother of a Student',
    }
]

const Testimonial = () => {

    return (
        <section className="review_section section_space bg-light" style={{ backgroundImage: `url(${Bg})` }}>
            {/* Floating bubbles */}
            <div className="floatingBubble bubble1"></div>
            <div className="floatingBubble bubble2"></div>
            <div className="floatingBubble bubble3"></div>

            <div className="container">
                <div className="heading_block text-center">
                    <h2 className="heading_text rainbowHeading mb-0">
                        What People Are Saying ✨
                    </h2>
                    <p className="subText">Real stories. Real smiles. Real Code254 magic!</p>
                </div>

                <div className="row">
                    <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 1, 991: 2 }}>
                        <Masonry columnsCount={4} gutter="30px">
                            {testimonial.map((t, idx) => (
                                <div className="review_block funCard pb-0" key={idx}>
                                    <h3 className="review_title sparkleTitle">“{t.Title}”</h3>
                                    <p className="review_commtent">{t.Des}</p>
                                    <div className="review_admin">
                                        <div className="review_admin_image avatarBounce">
                                            <img src={t.tImg} alt={t.Name} />
                                        </div>
                                        <div className="review_admin_info">
                                            <h4 className="review_admin_name">{t.Name}</h4>
                                            <span className="review_admin_designation">{t.sub}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Masonry>
                    </ResponsiveMasonry>
                </div>
            </div>

            <style>{`
                /* Rainbow gradient heading */
                .rainbowHeading {
                    background: linear-gradient(90deg, #ff4d4d, #ffb84d, #66d9ff, #8aff8a, #d28bff, #ff4d4d);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-size: 400% 400%;
                    animation: rainbowFlow 6s linear infinite;
                    font-weight: 800;
                }

                @keyframes rainbowFlow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }

                .subText {
                    font-size: 16px;
                    color: #555;
                    opacity: 0.85;
                    margin-top: 5px;
                }

                /* Fun card styles */
                .funCard {
                    background: #fff;
                    border-radius: 20px;
                    padding: 25px;
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                    box-shadow: 0 6px 20px rgba(0,0,0,0.1);
                    position: relative;
                }
                .funCard:hover {
                    transform: translateY(-8px) rotate(1deg);
                    border-color: #ffd86f;
                    box-shadow: 0 12px 30px rgba(255,200,70,0.3);
                }

                /* Sparkle emoji after title */
                .sparkleTitle::after {
                    content: "✨";
                    margin-left: 6px;
                    animation: sparkle 1.5s infinite ease-in-out;
                }
                @keyframes sparkle {
                    0% { opacity: 0; transform: scale(0.5); }
                    50% { opacity: 1; transform: scale(1.2); }
                    100% { opacity: 0; transform: scale(0.5); }
                }

                /* Avatar bounce */
                .avatarBounce img {
                    animation: bounceAvatar 2.5s infinite ease-in-out;
                }
                @keyframes bounceAvatar {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                    100% { transform: translateY(0); }
                }

                /* Floating bubbles */
                .floatingBubble {
                    position: absolute;
                    border-radius: 50%;
                    opacity: 0.3;
                    filter: blur(3px);
                    animation: floatBubble 10s infinite ease-in-out;
                }
                .bubble1 { width: 150px; height: 150px; background: #ff7d7d; top: 10%; left: -5%; }
                .bubble2 { width: 200px; height: 200px; background: #7dd0ff; bottom: 5%; right: -6%; }
                .bubble3 { width: 130px; height: 130px; background: #ffd86f; bottom: 40%; left: -4%; }

                @keyframes floatBubble {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-30px); }
                    100% { transform: translateY(0); }
                }
            `}</style>
        </section>
    );
}

export default Testimonial;
