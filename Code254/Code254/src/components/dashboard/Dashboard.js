// ===== SERVICE SECTION COMPONENT =====
import { useNavigate, Link } from "react-router-dom";
import Services from "../../api/service";
import Bg from "../../images/shapes/shape_title_under_line.svg";
import shape1 from "../../images/shapes/shape_line_5.svg";
import shape2 from "../../images/shapes/shape_line_6.svg";
import shape3 from "../../images/shapes/shape_space_1.svg";
import shape4 from "../../images/shapes/shape_angle_1.webp";
import shape5 from "../../images/shapes/shape_angle_2.webp";

const styles = {
  serviceCard: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "all 0.3s ease",
    height: 420,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    cursor: "pointer",
  },
  serviceIcon: { marginBottom: 15 },
  serviceTitle: { fontSize: "1.25rem", fontWeight: 700, margin: "10px 0" },
  serviceDescription: { fontSize: 14, color: "#555", marginBottom: 10 },
  featureList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    fontSize: 13,
    color: "#333",
  },
  startButton: {
    padding: "8px 15px",
    backgroundColor: "#0c55db",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.3s ease",
  },
  levelBadge: {
    padding: "5px 10px",
    borderRadius: 5,
    color: "#fff",
    fontWeight: 600,
    fontSize: 12,
  },
};

const ServiceSection = () => {
  const navigate = useNavigate();

  const ClickHandler = () => window.scrollTo(0, 0);

  const getLevelText = (title) => {
    if (
      title.toLowerCase().includes("fun") ||
      title.toLowerCase().includes("scratch")
    )
      return "Easy";
    if (
      title.toLowerCase().includes("robotics") ||
      title.toLowerCase().includes("interactive")
    )
      return "Intermediate";
    return "Hard";
  };

  const getLevelColor = (title) => {
    const level = getLevelText(title);
    if (level === "Easy") return "#4caf50";
    if (level === "Intermediate") return "#ff9800";
    return "#f44336";
  };

  return (
    <section className="service_section pt-175 pb-80 bg-light section_decoration xb-hidden">
      <div className="container">
        <div className="heading_block text-center">
          <div
            className="heading_focus_text has_underline d-inline-flex"
            style={{ backgroundImage: `url(${Bg})` }}
          >
            Learn with us more! 
          </div>
          <h2 className="heading_text mb-0">
            Courses <mark>you</mark> can explore
          </h2>
        </div>

        <div className="row" style={{ marginTop: 40 }}>
          {Services.map((service) => (
            <div
              className="col-lg-4 col-md-6"
              key={service.Id}
              style={{ marginBottom: 30 }}
            >
              <div
                className="serviceCard"
                style={{ ...styles.serviceCard }}
                onClick={() => navigate(`/service-single/${service.slug}`)}
              >
                <div style={styles.serviceIcon}>
                  <img
                    src={service.sImg}
                    alt={service.title}
                    style={{
                      width: "100%",
                      height: 180,
                      objectFit: "cover",
                      borderRadius: 10,
                    }}
                  />
                </div>
                <h3 style={styles.serviceTitle}>
                  <Link
                    onClick={ClickHandler}
                    to={`/service-single/${service.slug}`}
                    style={{ textDecoration: "none", color: "#0c55db" }}
                  >
                    {service.title}
                  </Link>
                </h3>
                <p style={styles.serviceDescription}>{service.description}</p>
                <ul style={styles.featureList}>
                  {service.thumb1 && (
                    <li>
                      <i
                        className="fa-regular fa-circle-dot"
                        style={{ color: "#0c55db", marginRight: 6 }}
                      ></i>
                      {service.thumb1}
                    </li>
                  )}
                  {service.thumb2 && (
                    <li>
                      <i
                        className="fa-regular fa-circle-dot"
                        style={{ color: "#0c55db", marginRight: 6 }}
                      ></i>
                      {service.thumb2}
                    </li>
                  )}
                </ul>
                <div
                  style={{
                    marginTop: 15,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      ...styles.levelBadge,
                      backgroundColor: getLevelColor(service.title),
                    }}
                  >
                    {getLevelText(service.title)}
                  </span>
                  <Link
                    to={`/service-single/${service.slug}`}
                    onClick={ClickHandler}
                    style={{ textDecoration: "none" }}
                  >
                    <button style={styles.startButton}>Start</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SHAPE DECORATIONS */}
      <div className="decoration_item shape_image_1">
        <img src={shape1} alt="Code254 Shape" />
      </div>
      <div className="decoration_item shape_image_2">
        <img src={shape2} alt="Code254 Shape" />
      </div>
      <div className="decoration_item shape_image_3">
        <img src={shape3} alt="Code254 Shape" />
      </div>
      <div className="decoration_item shape_image_4">
        <img src={shape4} alt="Code254 Shape Angle" />
      </div>
      <div className="decoration_item shape_image_5">
        <img src={shape5} alt="Code254 Shape Angle" />
      </div>
    </section>
  );
};

export default ServiceSection;
