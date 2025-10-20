import { useState } from "react";

const Navbar = ({ active, setActive }) => {
  const sections = ["About", "Timeline", "Projects", "Skills", "Certificates", "Contact"];
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (section) => {
    setActive(section);
    setIsOpen(false); // Auto-close drawer
  };

  return (
    <div className="d-flex justify-content-center py-3 position-relative">
      {/* Glass navbar */}
      <nav
        className="navbar-wrapper d-flex align-items-center justify-content-between"
        style={{
          padding: "0.5rem 1.5rem",
          width: "950px",
          maxWidth: "95%",
          background: "rgba(255, 255, 255, 0.05)",
          backdropFilter: "blur(15px)",
          borderRadius: "20px",
          border: "1px solid rgba(255,255,255,0.2)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.37)",
          position: "relative",
        }}
      >
        {/* Left: Portfolio Brand */}
        <span
          className="brand"
          style={{
            fontSize: "1.8rem",
            color: "#FF3B3B",
            fontWeight: "700",
          }}
        >
          Portfolio
        </span>

        {/* Desktop Menu */}
        <div
          className="nav-menu d-none d-lg-flex gap-4 justify-content-end"
          style={{ flex: 1, justifyContent: "flex-end" }}
        >
          {sections.map((section) => (
            <button
              key={section}
              className={`nav-btn ${active === section ? "active" : ""}`}
              onClick={() => setActive(section)}
              style={{
                padding: "0.5rem 1rem",
                borderRadius: "12px",
                background: active === section ? "rgba(255,59,59,0.8)" : "transparent",
                color: "#fff",
                fontWeight: "600",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {section}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button (Right Side) */}
        <button
          className="drawer-toggle d-lg-none"
          onClick={() => setIsOpen(!isOpen)}
          style={{
            padding: "0.5rem 1rem",
            borderRadius: "12px",
            background: "rgba(255,59,59,0.8)",
            color: "#fff",
            fontWeight: "600",
            border: "none",
            cursor: "pointer",
            marginLeft: "auto",
          }}
        >
          ☰
        </button>

        {/* Mobile Drawer */}
        {isOpen && (
          <div
            className="mobile-drawer"
            style={{
              position: "absolute",
              top: "100%",
              right: 0,
              width: "100%",
              background: "rgba(30,30,30,0.9)",
              backdropFilter: "blur(15px)",
              borderRadius: "0 0 20px 20px",
              display: "flex",
              flexDirection: "column",
              padding: "1rem 0",
              zIndex: 9,
            }}
          >
            {sections.map((section) => (
              <button
                key={section}
                className={`drawer-btn ${active === section ? "active" : ""}`}
                onClick={() => handleClick(section)}
                style={{
                  padding: "0.8rem 1rem",
                  textAlign: "center",
                  background: active === section ? "rgba(255,59,59,0.8)" : "transparent",
                  color: "#fff",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  margin: "0.2rem 0",
                }}
              >
                {section}
              </button>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
