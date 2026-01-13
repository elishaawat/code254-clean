import Teams from '../../api/team';
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import sImg1 from '../../images/icons/icon_facebook.svg';
import sImg2 from '../../images/icons/icon_twitter_x.svg';
import sImg3 from '../../images/icons/icon_linkedin.svg';
import sImg4 from '../../images/icons/icon_instagram.svg';

const TeamSection = () => {
    const handleClick = () => window.scrollTo(10, 0);

    return (
        <section className="team_section xb-hidden section_space">
            <div className="container">
                <div className="heading_block text-center">
                    <h2 className="heading_text mb-0">Meet Our Superheroes</h2>
                    <p className="subheading_text mt-2">
                        Our amazing coding wizards across Kenya help kids explore robotics, apps, and digital magic!
                    </p>
                </div>

                <div className="team_carousel mt-4">
                    <Swiper
                        loop={true} // first slide flush left
                        spaceBetween={10}
                        allowTouchMove={true}
                        centeredSlides={false}
                        pagination={{ clickable: true }}
                        speed={800}
                        breakpoints={{
                            320: { slidesPerView: 1, spaceBetween: 10 },
                            576: { slidesPerView: 2, spaceBetween: 15 },
                            1025: { slidesPerView: 3, spaceBetween: 20 },
                        }}
                        className="team-swiper"
                    >
                        {Teams.slice(0, 6).map((team, index) => (
                            <SwiperSlide key={index}>
                                <div className="team_block">
                                    <div className="team_member_image">
                                        <Link onClick={handleClick} className="image_wrap" to={`/team-single/${team.slug}`} aria-label="Team Details Button">
                                            <img src={team.tImg} alt={team.name} />
                                            <i className="fa-solid fa-arrow-up-right"></i>
                                        </Link>
                                    </div>
                                    <div className="team_member_info text-center">
                                        <h3 className="team_member_name">
                                            <Link onClick={handleClick} to={`/team-single/${team.slug}`}>{team.name}</Link>
                                        </h3>
                                        <h4 className="team_member_designation">
                                            {team.title === 'Lead Software Engineer' ? 'Code Captain' :
                                             team.title === 'Full-Stack Developer' ? 'App Explorer' :
                                             team.title === 'UI/UX Designer' ? 'Design Wizard' :
                                             team.title === 'Data Analyst' ? 'Data Detective' :
                                             team.title === 'Project Manager' ? 'Team Hero' : team.title}
                                        </h4>
                                        <ul className="social_icons_block unordered_list justify-content-center">
                                            {[sImg1, sImg2, sImg3, sImg4].map((icon, i) => (
                                                <li key={i}>
                                                    <Link onClick={handleClick} to={`/team-single/${team.slug}`}>
                                                        <img src={icon} alt={`social-${i}`} />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="text-center mt-4">
                    <Link className="btn btn-outline-light" to="/team">
                        <span className="btn_label" data-text="Meet All Heroes">Meet All Heroes</span>
                        <span className="btn_icon">
                            <i className="fa-solid fa-arrow-up-right"></i>
                        </span>
                    </Link>
                </div>
            </div>

            <style>{`
                .team-swiper .swiper-wrapper {
                    justify-content: flex-start !important; /* first slide flush left */
                }
                .team_swiper .swiper-slide {
                    margin-left: 100px !important; /* remove extra left margin */
                }
            `}</style>
        </section>
    );
}

export default TeamSection;
