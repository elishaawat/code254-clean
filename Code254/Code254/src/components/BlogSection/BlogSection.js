import React, { useEffect, useRef, useState } from "react";
import { TweenMax, Power1 } from "gsap";
import Bg from "../../images/shapes/bg_pattern_1.png";

const BlogSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const animateStars = () => {
      if (!sectionRef.current) return;

      const numberOfStars = 50;
      for (let i = 0; i < numberOfStars; i++) {
        const star = document.createElement("div");
        star.className = "blob fa fa-star";
        star.style.position = "absolute";
        star.style.top = Math.random() * sectionRef.current.offsetHeight + "px";
        star.style.left = Math.random() * sectionRef.current.offsetWidth + "px";
        star.style.color = "#ffdd57";
        star.style.fontSize = 15 + Math.random() * 25 + "px";
        star.style.opacity = 0.7;
        sectionRef.current.appendChild(star);

        const x = (Math.random() - 0.5) * 250;
        const y = (Math.random() - 0.5) * 250;
        const rotation = Math.random() * 360;
        const duration = 3 + Math.random() * 3;

        TweenMax.to(star, duration, {
          x,
          y,
          rotation,
          opacity: 0,
          scale: 0.5 + Math.random(),
          ease: Power1.easeOut,
          onComplete: () => star.remove(),
        });
      }
    };

    const interval = setInterval(animateStars, 1200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="blog_section section_space"
      style={{
        position: "relative",
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        overflow: "hidden",
        zIndex: 0,
        padding: "60px 0",
      }}
    >
      <div style={{ position: "relative", zIndex: 2 }} className="container">
        <div className="heading_block text-center mb-5">
          <h2 className="heading_text mb-0" style={{ fontSize: "2.5rem", color: "#020842" }}>
            🛠️ Dive Into Amazing Student Projects
          </h2>
        </div>

        <div className="row g-4">
          <ProjectCard
            title="Congratulations!"
            colorGradient="linear-gradient(135deg, #82d5fcff, #008badff)"
            content={<h1 style={{ cursor: "pointer" }}>🎉 Congrats!</h1>}
          />

          <ProjectCard
            title="Interactive Color Box"
            colorGradient="linear-gradient(135deg, #ff6f61, #ff9a8b)"
            content={<InteractiveBox />}
          />

          <ProjectCard
            title="Hover Card"
            colorGradient="linear-gradient(135deg, #6a5acd, #9b8aff)"
            content={<HoverCard />}
          />

          <ProjectCard
            title="Simple Calculator"
            colorGradient="linear-gradient(135deg, #3cb371, #81e6d9)"
            content={<SimpleCalculator />}
          />
        </div>
      </div>

      <style>{`
        .blob { pointer-events:none; }
        input { width:60px; text-align:center; margin:3px; border-radius:8px; border:none; padding:6px; font-weight:bold; color:#333; }
        input:focus { outline:none; box-shadow: 0 0 5px #ff7f50; }
        button { margin-top:5px; border-radius:8px; padding:6px 12px; cursor:pointer; background:#ff7f50; color:white; font-weight:bold; transition:0.3s; }
        button:hover { background:#ff4500; }
      `}</style>
    </section>
  );
};

// -------------------- Reusable Project Card -------------------- //
const ProjectCard = ({ title, colorGradient, content }) => (
  <div className="col-lg-3 col-md-6">
    <div
      className="blog_post_block"
      style={{
        marginBottom: "30px",
        borderRadius: "15px",
        overflow: "hidden",
        boxShadow: "0 8px 15px rgba(0,0,0,0.2)",
        transition: "transform 0.3s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
    >
      <div
        className="blog_post_image"
        style={{
          minHeight: "250px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: colorGradient,
          borderRadius: "15px 15px 0 0",
        }}
      >
        {content}
      </div>
      <div className="blog_post_content text-center p-3" style={{ background: "#fff" }}>
        <h3 className="blog_post_title" style={{ color: "#ff7f50" }}>
          {title}
        </h3>
      </div>
    </div>
  </div>
);

// -------------------- Project Components -------------------- //

const InteractiveBox = () => {
  const [color, setColor] = useState("red");
  return (
    <div
      style={{
        width: "100px",
        height: "100px",
        background: color,
        cursor: "pointer",
        borderRadius: "12px",
        boxShadow: "0 5px 10px rgba(0,0,0,0.2)",
      }}
      onClick={() => setColor("#" + Math.floor(Math.random() * 16777215).toString(16))}
    >
      Click Me
    </div>
  );
};

const HoverCard = () => {
  return (
    <div
      style={{
        width: "100px",
        height: "100px",
        background: "orange",
        textAlign: "center",
        lineHeight: "100px",
        transition: "0.3s",
        borderRadius: "12px",
        cursor: "pointer",
        boxShadow: "0 5px 10px rgba(0,0,0,0.2)",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.3) rotate(5deg)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1) rotate(0deg)")}
    >
      Hover Me
    </div>
  );
};

const SimpleCalculator = () => {
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  const handleAdd = () => alert(Number(a) + Number(b));

  return (
    <div style={{ textAlign: "center" }}>
      <input value={a} onChange={(e) => setA(e.target.value)} type="number" placeholder="A" />
      <input value={b} onChange={(e) => setB(e.target.value)} type="number" placeholder="B" />
      <br />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default BlogSection;
