import React from "react";
import Services from "../../api/service";
import { Link } from "react-router-dom";

const ServiceSection = (props) => {
  const ClickHandler = () => {
    window.scrollTo(10, 0);
  };

  return (
    <section className="service_section section_space xb-hidden pb-0">
      <div className="container">
        <div className="heading_block text-center">
          <h2 className="heading_text mb-0">Classes & Services</h2>
        </div>

        <div className="row">
          {Services.slice(0, 5).map((service, srv) => (
            <div className={`${service.col} mt-30`} key={srv}>
              {service.title ? (
                <div className="service_block">
                  <div className="service_image">
                    <img src={service.sImg} alt="coding school" />
                  </div>
                  <div className="service_content">
                    <h3 className="service_title">
                      <Link
                        onClick={ClickHandler}
                        to={`/service-single/${service.slug}`}
                      >
                        {service.title}
                      </Link>
                    </h3>

                    <div className="links_wrapper">
                      <ul className="category_btns_group unordered_list">
                        <li>
                          <Link
                            onClick={ClickHandler}
                            to={`/service-single/${service.slug}`}
                          >
                            {service.thumb1}
                          </Link>
                        </li>
                        <li>
                          <Link
                            onClick={ClickHandler}
                            to={`/service-single/${service.slug}`}
                          >
                            {service.thumb2}
                          </Link>
                        </li>
                      </ul>
                      <Link
                        onClick={ClickHandler}
                        to={`/service-single/${service.slug}`}
                        className="icon_block"
                      >
                        <i className="fa-regular fa-arrow-up-right"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>
          ))}
        </div>

        <div className="btns_group pb-0">
          <Link
            onClick={ClickHandler}
            to="/service"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "14px 24px",
              borderRadius: "28px",
              border: "3px dashed #ff6f91",
              background:
                "linear-gradient(135deg, #ffecb3, #ffd6a5, #a0c4ff, #caffbf)",
              color: "#333",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
              boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              transition: "transform 0.25s, box-shadow 0.25s",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.12) rotate(-2deg)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.35)";
              const icon = e.currentTarget.querySelector(".btn_icon i");
              icon.style.transform = "rotate(15deg) translateX(3px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1) rotate(0deg)";
              e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
              const icon = e.currentTarget.querySelector(".btn_icon i");
              icon.style.transform = "rotate(0deg) translateX(0)";
            }}
          >
            <span
              className="btn_label"
              style={{ position: "relative", zIndex: 1 }}
            >
              Ask for Guidance
            </span>
            <span
              className="btn_icon"
              style={{ display: "inline-block", transition: "transform 0.3s" }}
            >
              <i className="fa-solid fa-arrow-up-right"></i>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
