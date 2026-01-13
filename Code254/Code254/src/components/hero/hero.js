import React from "react";
import { useNavigate } from "react-router-dom";
import Bg from "../../images/shapes/shape_title_under_line.svg";
import circle4 from "../../images/hero/circle_engine_16.png";
import shape1 from "../../images/hero/shape_image_1.webp";
import shape2 from "../../images/hero/shape_image_2.webp";
import shape3 from "../../images/hero/shape_image_3.webp";
import shape4 from "../../images/hero/shape_image_4.webp";

const Hero2 = () => {
  const navigate = useNavigate();

  const handleStartCoding = () => {
    const user = localStorage.getItem("user"); // or "authUser", depending on your app

    if (user) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  return (
    <section className="software_company_hero_section xb-hidden">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="content_wrap">
              <div
                className="heading_focus_text has_underline text-white d-inline-flex"
                style={{ backgroundImage: `url(${Bg})` }}
              >
                Code254
              </div>

              <h1 className="text-white">
                Shaping the Next Generation of <mark>Young Coders</mark>
              </h1>

              <p>
                We help children build strong digital skills early, giving them
                confidence to succeed in a technology-driven world.
              </p>

              <ul className="step_list text-white unordered_list_block">
                <li>Kids learn by building fun, real projects</li>
                <li>Skills grow step by step, at every child’s pace</li>
              </ul>

              <ul className="btns_group unordered_list p-0 justify-content-start">
                <li>
                  <button className="btn" onClick={handleStartCoding}>
                    <span className="btn_label" data-text="start coding!">
                      Start coding !
                    </span>
                    <span className="btn_icon">
                      <i className="fa-solid fa-arrow-up-right"></i>
                    </span>
                  </button>
                </li>

                <li>
                  <a className="hotline_block" href="tel:+254745040360">
                    <span className="hotline_icon">
                      <i className="fa-solid fa-phone-volume"></i>
                    </span>
                    <span className="hotline_content">
                      <small>CONTACT US</small>
                      <strong className="text-white">(+254) 745 040 360</strong>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="engine_image">
              <div className="image_wrap_4">
                <img src={circle4} alt="Engine" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="shape_image_1">
        <img src={shape1} alt="Engine" />
      </div>
      <div className="shape_image_2">
        <img src={shape2} alt="Engine" />
      </div>
      <div className="shape_image_3">
        <img src={shape3} alt="Engine" />
      </div>
      <div className="shape_image_4">
        <img src={shape4} alt="Engine" />
      </div>
    </section>
  );
};

export default Hero2;
