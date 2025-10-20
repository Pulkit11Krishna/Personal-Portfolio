import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaNode,
} from "react-icons/fa";
import { SiFigma, SiCanva, SiBootstrap, SiMysql } from "react-icons/si";
import { SiMongodb, SiPhp } from "react-icons/si";

// Importing images
import HRImg from "../assets/HRManagement.png";
import ShreepatiImg from "../assets/EducationalWebsite.png"
import PortfolioImg from "../assets/PortfolioWebsite.png";
import CreativeXImg from "../assets/CreativeXWebsite.png";
import HeadphoneLogo from "../assets/HeadphoneProduct.jpg";
import BicycleLogo from "../assets/office2.png";
import EducationLogo from "../assets/office3.png";
import Green from "../assets/office1.png";

const projects = [
  {
    id: 1,
    title: "HR Management System",
    description: "Role-based dashboards for employees and admins with clean workflows.",
    image: HRImg,
    tech: [
      { icon: <FaHtml5 />, color: "#FF6600" },
      { icon: <FaCss3Alt />, color: "#264de4" },
      { icon: <FaJsSquare />, color: "#f7df1e" },
      { icon: <SiPhp />, color: "#bc17e1ff" },
      { icon: <SiMysql />, color: "#00758F" },
    ],
    link: "#",
  },
  {
    id: 2,
    title: "Analytics Dashboard",
    description: "Data-driven dashboard with D3.js charts and responsive design.",
    image: ShreepatiImg,
    tech: [
      { icon: <FaReact />, color: "#61DBFB" },
      { icon: <FaJsSquare />, color: "#f7df1e" },
    ],
    link: "#",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description: "Premium portfolio layout using Bootstrap and responsive design.",
    image: PortfolioImg,
    tech: [
      { icon: <FaReact />, color: "#61DBFB" },
      { icon: <FaNode />, color: "#3C873A" },
      { icon: <SiMongodb />, color: "#47A248" },
      { icon: <SiMysql />, color: "#00758F" },
    ],
    link: "#",
  },
  {
    id: 4,
    title: "CreativeX",
    description: "Premium portfolio layout using Bootstrap and responsive design.",
    image: CreativeXImg,
    tech: [
      { icon: <FaReact />, color: "#61DBFB" },
      { icon: <FaNode />, color: "#3C873A" },
      { icon: <SiMongodb />, color: "#47A248" },
      { icon: <SiMysql />, color: "#00758F" },
    ],
    link: "#",
  },
  {
    id: 5,
    title: "Headphone Product ",
    description: "Figma design turned into responsive web UI for headphones product.",
    image: HeadphoneLogo,
    tech: [
      { icon: <SiFigma />, color: "#fb07beff" },
     
    ],
    link: "#",
  },
  {
    id: 6,
    title: "Bicycle Website",
    description: "Figma-based design for a clean and modern bicycle website.",
    image: BicycleLogo,
    tech: [
       { icon: <SiFigma />, color: "#fb07beff" },
    
    ],
    link: "#",
  },
  {
    id: 7,
    title: "Education Website",
    description: "Designed and implemented responsive education website using Figma mockup.",
    image: Green,
    tech: [
       { icon: <SiFigma />, color: "#fb07beff" },
      
    ],
    link: "#",
  },
  {
    id: 8,
    title: "Cafe Website",
    description: "Designed and implemented responsive Cafe website using Figma mockup.",
    image: EducationLogo,
    tech: [
       { icon: <SiFigma />, color: "#fb07beff" },
     
    ],
    link: "#",
  },
];

const Projects = () => {
  return (
    <section
      className="d-flex flex-column justify-content-center align-items-center fade-in"
      style={{
        minHeight: "100vh",
        width: "100%",
        padding: "2rem 1rem 4rem 1rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "#1E1E1E",
        color: "#E0E0E0",
      }}
    >
      <h1
        className="animate-slide"
        style={{
          color: "#FF3B3B",
          fontFamily: "'Orbitron', sans-serif",
          textShadow: "0 0 6px rgba(255, 59, 59, 0.5)",
          letterSpacing: "2px",
          marginBottom: "4rem",
        }}
      >
        Projects
      </h1>

      <div
        className="animate-fade"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", // increased min width
          gap: "3rem",
          width: "100%",
          maxWidth: "1400px", // increased max-width
        }}
      >
        {projects.map((project, idx) => (
          <div
            key={idx}
            style={{
              background: "rgba(255, 255, 255, 0.05)",
              backdropFilter: "blur(12px)",
              borderRadius: "15px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              textAlign: "center",
              transition: "all 0.3s ease",
            }}
            className="project-card"
          >
            <div style={{ width: "100%", height: "220px", position: "relative" }}> {/* fixed height */}
              <img
                src={project.image}
                alt={project.title}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover", // cover instead of stretching
                }}
              />
            </div>

            <div style={{ padding: "1rem" }}>
              <h3 style={{ color: "#FF3B3B", marginBottom: "0.5rem" }}>{project.title}</h3>
              <p style={{ color: "#ccc", fontSize: "0.9rem", marginBottom: "0.8rem" }}>
                {project.description}
              </p>
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "0.5rem",
                  fontSize: "1.5rem",
                }}
              >
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    style={{
                      color: tech.color,
                      transition: "transform 0.3s ease",
                      display: "inline-block",
                    }}
                    className="tech-icon"
                  >
                    {tech.icon}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  marginTop: "1rem",
                  padding: "6px 14px",
                  borderRadius: "8px",
                  backgroundColor: "#FF3B3B",
                  color: "#fff",
                  fontWeight: "600",
                  textDecoration: "none",
                }}
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .project-card:hover {
          box-shadow: 0 0 20px #FF3B3B, 0 0 30px rgba(255, 59, 59, 0.5);
          transform: translateY(-5px);
        }

        .tech-icon:hover {
          transform: scale(1.3);
        }

        /* Animations */
        .fade-in {
          opacity: 0;
          animation: fadeIn 1s forwards;
        }

        .animate-slide {
          opacity: 0;
          transform: translateY(-20px);
          animation: slideIn 1s forwards;
        }

        .animate-fade {
          opacity: 0;
          animation: fadeIn 1s forwards;
          animation-delay: 0.3s;
        }

        @keyframes fadeIn {
          to { opacity: 1; }
        }

        @keyframes slideIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
