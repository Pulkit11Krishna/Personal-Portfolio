import React, { useEffect, useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaPython,
  FaLaptopCode,
  FaPaintBrush,
} from "react-icons/fa";
import { SiFigma, SiCanva, SiBootstrap, SiMysql } from "react-icons/si";
import Leader from "../assets/leader.png";
import dpsLogo from "../assets/dps.png";
import doonLogo from "../assets/doon.png";
import rpLogo from "../assets/rps.png";

const About = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => setLoaded(true), []);

  const leftIcons = [
    { icon: FaHtml5, color: "#E34F26" },
    { icon: FaCss3Alt, color: "#264DE4" },
    { icon: FaJsSquare, color: "#F7DF1E" },
    { icon: FaReact, color: "#61DBFB" },
    { icon: FaNodeJs, color: "#3C873A" },
  ];

  const rightIcons = [
    { icon: FaPython, color: "#306998" },
    { icon: SiMysql, color: "#00758F" },
    { icon: SiBootstrap, color: "#563D7C" },
    { icon: SiFigma, color: "#A259FF" },
    { icon: SiCanva, color: "#00C4CC" },
  ];

  const education = [
    {
      title: "10th - Delhi Public School",
      logo: dpsLogo,
      year: 2020,
      board: "CBSE",
      percentage: "81%",
      color: "#0ce71aff",
    },
    {
      title: "12th - Doon Public School",
      logo: doonLogo,
      year: 2022,
      board: "CBSE",
      percentage: "73%",
      color: "#264DE4",
    },
    {
      title: "B.Tech CSE - RP Sharma Institute",
      logo: rpLogo,
      year: 2025,
      board: "University",
      percentage: "CGPA 8.5",
      color: "#FF3B3B",
    },
  ];

  const hobbies = [
    { title: "Video Editing", icon: FaLaptopCode, color: "#4CAF50" },
    { title: "UI/UX Design", icon: SiFigma, color: "#A259FF" },
    { title: "Motion Graphics", icon: FaPaintBrush, color: "#E91E63" },
    { title: "Exploring Web Tech", icon: FaReact, color: "#61DBFB" },
    { title: "Learning New Tools", icon: SiCanva, color: "#00C4CC" },
  ];

  return (
    <section
      style={{
        position: "relative",
        width: "100%",
        padding: "5rem 2rem",
        background: "#121212",
        color: "#E0E0E0",
        opacity: loaded ? 1 : 0,
        transform: loaded ? "translateY(0px)" : "translateY(30px)",
        transition: "opacity 1s ease, transform 1s ease",
      }}
    >
      {/* Desktop Icons */}
      <div className="desktop-left-icons">
        {leftIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="tech-icon" style={{ color: item.color }}>
              <Icon />
            </div>
          );
        })}
      </div>
      <div className="desktop-right-icons">
        {rightIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="tech-icon" style={{ color: item.color }}>
              <Icon />
            </div>
          );
        })}
      </div>

      {/* Mobile Top Icons */}
      <div className="mobile-top-icons">
        {leftIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="mobile-tech-icon"
              style={{ color: item.color }}
            >
              <Icon />
            </div>
          );
        })}
      </div>

      {/* About Me Box */}
      <div className="about-box">
        <div className="profile-img">
          <img src={Leader} alt="Profile" />
        </div>
        <h2>About Me</h2>
        <p>
          I’m Pulkit Krishna, a dedicated Full-Stack Developer and Creative
          Technologist...
        </p>

        <div className="cards-wrapper">
          {/* Education */}
          <div className="card-container">
            <h3>Education</h3>
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="card-item"
                style={{ borderColor: edu.color }}
              >
                <img src={edu.logo} alt={edu.title} />
                <div className="card-text">
                  <strong style={{ color: edu.color }}>{edu.title}</strong>
                  <span>
                    {edu.board} - {edu.percentage}
                  </span>
                  <span>{edu.year}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Hobbies */}
          <div className="card-container">
            <h3>Hobbies & Skills</h3>
            {hobbies.map((hobby, idx) => {
              const Icon = hobby.icon;
              return (
                <div
                  key={idx}
                  className="card-item"
                  style={{ color: hobby.color }}
                >
                  <Icon size={40} />
                  <span>{hobby.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Icons */}
      <div className="mobile-bottom-icons">
        {rightIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="mobile-tech-icon"
              style={{ color: item.color }}
            >
              <Icon />
            </div>
          );
        })}
      </div>

      {/* CSS */}
      <style>{`
        .desktop-left-icons, .desktop-right-icons {
          position: absolute;
          top: 15%;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          z-index: 1;
        }
        .desktop-left-icons { left: 1rem; }
        .desktop-right-icons { right: 1rem; }

        .tech-icon {
          width: 70px;
          height: 70px;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 15px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(10px);
          font-size: 2rem;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        .tech-icon:hover { transform: scale(1.5); box-shadow: 0 0 20px currentColor; }

        .about-box {
          max-width: 1400px;
          margin: 0 auto;
          padding: 3rem;
          background: rgba(255,255,255,0.05);
          border-radius: 35px;
          backdrop-filter: blur(15px);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
        }
        .profile-img {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid #FF3B3B;
          box-shadow: 0 0 25px rgba(255,59,59,0.5);
        }
        .profile-img img { width: 100%; height: 100%; object-fit: cover; }
        h2 { color: #FF3B3B; font-family: 'Orbitron', sans-serif; font-size: 3rem; text-shadow: 0 0 8px rgba(255,59,59,0.6); }
        p { max-width: 900px; font-size: 1.2rem; line-height: 1.8; text-align: center; font-family: 'Poppins', sans-serif; }

        .cards-wrapper {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 2rem;
          width: 100%;
        }
        .card-container {
          flex: 1 1 400px;
          background: rgba(255,255,255,0.05);
          border-radius: 25px;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
        }
        .card-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          width: 100%;
          padding: 1rem;
          border-radius: 15px;
          border: 2px solid transparent;
          background: rgba(255,255,255,0.08);
          transition: all 0.3s ease;
        }
        .card-item:hover { transform: scale(1.03); }
        .card-item img { width: 60px; height: 60px; border-radius: 12px; object-fit: cover; }
        .card-text { display: flex; flex-direction: column; }

        .mobile-top-icons, .mobile-bottom-icons { display: none; width: 100%; justify-content: space-around; gap: 1rem; margin: 1rem 0; }
        .mobile-tech-icon {
          width: 60px; height: 60px; border-radius: 50%;
          display: flex; justify-content: center; align-items: center;
          background: rgba(255,255,255,0.05); backdrop-filter: blur(10px);
          font-size: 2.5rem; transition: all 0.3s ease; cursor: pointer;
        }
        .mobile-tech-icon:hover { transform: scale(1.5); box-shadow: 0 0 20px currentColor; }

        @media (max-width: 900px) {
          .desktop-left-icons, .desktop-right-icons { display: none; }
          .mobile-top-icons, .mobile-bottom-icons { display: flex; }

          .about-box { width: 95%; padding: 2rem; }
          .card-container { width: 100%; padding: 1.5rem; gap: 1rem; }
          .card-item { flex-direction: row; padding: 0.8rem; }
        }
      `}</style>
    </section>
  );
};

export default About;
