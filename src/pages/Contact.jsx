import React, { useRef, useEffect, useState } from "react";
import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaEnvelope,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

const Contact = () => {
  const sectionRef = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const leftIcons = [
    { icon: FaLinkedin, color: "#0e76a8", name: "LinkedIn" },
    { icon: FaGithub, color: "#fff", name: "GitHub" },
    { icon: FaWhatsapp, color: "#25D366", name: "WhatsApp" },
  ];

  const rightIcons = [
    { icon: FaEnvelope, color: "#FF3B3B", name: "Email" },
    { icon: FaInstagram, color: "#E4405F", name: "Instagram" },
    { icon: FaFacebook, color: "#1877F2", name: "Facebook" },
  ];

  return (
    <section ref={sectionRef} className="contact-section">
      {/* Left Icons */}
      <div className="contact-icons left">
        {leftIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`icon-wrapper ${visible ? "visible" : ""}`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="icon-box">
                <Icon size={30} color={item.color} />
              </div>
              <div className="icon-name">{item.name}</div>
            </div>
          );
        })}
      </div>

      {/* Contact Form */}
      <div className={`contact-form-wrapper ${visible ? "visible" : ""}`}>
        <h2>Contact</h2>
        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea rows="5" placeholder="Your Message"></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>

      {/* Right Icons */}
      <div className="contact-icons right">
        {rightIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`icon-wrapper ${visible ? "visible" : ""}`}
              style={{ animationDelay: `${idx * 0.2}s` }}
            >
              <div className="icon-box">
                <Icon size={30} color={item.color} />
              </div>
              <div className="icon-name">{item.name}</div>
            </div>
          );
        })}
      </div>

      <style>{`
        .contact-section {
          min-height: 130vh;
          width: 100%;
          padding: 6rem 2rem;
          background: #121212;
          color: #E0E0E0;
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
          flex-direction: row;
        }

        .contact-icons {
          display: flex;
          flex-direction: column;
          gap: 2rem;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          align-items: center;
        }
        .contact-icons.left { left: 0; }
        .contact-icons.right { right: 0; }

        .icon-wrapper {
          opacity: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          transition: transform 0.3s ease;
        }
        .icon-wrapper.visible {
          opacity: 1;
          animation: fadeInUpSide 0.8s forwards;
        }

        .icon-box {
          width: 60px;
          height: 60px;
          background: rgba(255,255,255,0.05);
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 12px;
          box-shadow: 0 0 10px rgba(255,59,59,0.3);
          transition: all 0.3s ease;
        }
        .icon-box:hover {
          transform: scale(1.3);
          box-shadow: 0 0 15px rgba(255,59,59,0.7);
        }

        .icon-name {
          margin-top: 0.5rem;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .contact-form-wrapper {
          width: 70%;
          max-width: 900px;
          padding: 5rem 4rem;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(15px);
          border-radius: 35px;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          align-items: center;
          box-shadow: 0 0 25px rgba(255,59,59,0.2);
          opacity: 0;
          transform: translateY(50px);
          transition: all 0.6s ease;
        }
        .contact-form-wrapper.visible {
          opacity: 1;
          transform: translateY(0);
        }

        .contact-form-wrapper h2 {
          font-family: 'Orbitron', sans-serif;
          font-size: 3rem;
          color: #FF3B3B;
          text-align: center;
          text-shadow: 0 0 8px rgba(255,59,59,0.6);
        }

        form {
          width: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        input, textarea {
          padding: 1rem;
          border-radius: 15px;
          border: none;
          background: rgba(255,255,255,0.1);
          color: #E0E0E0;
          font-size: 1rem;
        }

        button {
          padding: 1rem 2rem;
          font-size: 1.2rem;
          border-radius: 15px;
          font-weight: 600;
          background-color: #FF3B3B;
          color: #fff;
          border: none;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        button:hover {
          transform: scale(1.05);
          box-shadow: 0 0 15px rgba(255,59,59,0.7);
        }

        @keyframes fadeInUpSide {
          to { opacity: 1; transform: translateY(0); }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .contact-section {
            flex-direction: column;
            padding: 3rem 1rem;
          }
          .contact-icons {
            flex-direction: row;
            position: relative;
            top: auto;
            transform: none;
            margin: 1rem 0;
            gap: 2.5rem;
          }
          .contact-icons.left { order: -1; }
          .contact-icons.right { order: 1; }
          .icon-name { font-size: 1rem; }
          .contact-form-wrapper { width: 95%; padding: 3rem 2rem; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
