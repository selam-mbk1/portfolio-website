import profile from "../assets/profile.jpg";
import { Typewriter } from "react-simple-typewriter";
function Hero() {
  return (
    <section id="home" style={styles.hero}>
        <div style={styles.glow}></div>
        <div style={styles.grid}></div>
        <div style={styles.container}>
        
        {/* LEFT SIDE */}
        <div style={styles.left}>
          <p style={styles.intro}>Hi, I’m</p>

          <h1 style={styles.name}>
            <span style={styles.highlight}>Selamawit</span>
          </h1>

          <p style={styles.role}>
  <Typewriter
    words={[
      "Full Stack Developer",
      "Data Scientist",
      "Computer Engineering Student",
    ]}
    loop={0} // infinite
    cursor
    cursorStyle="|"
    typeSpeed={70}
    deleteSpeed={50}
    delaySpeed={1500}
  />
</p>

          <p style={styles.desc}>
            I build modern, responsive, and powerful web applications.
          </p>

          <div style={styles.buttons}>
            <div style={styles.buttons}>
                <button
                  style={styles.mainBtn}
                  onClick={() => {
                  document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = "scale(1.08)";
                    e.target.style.boxShadow = "0 0 40px rgba(168, 85, 247, 1)";
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = "scale(1)";
                    e.target.style.boxShadow = "0 0 20px rgba(168, 85, 247, 0.6)";
                  }}
                >
                  Got a Project?
                </button>

            <a href="/resume.pdf" download style={{ textDecoration: "none" }}>
                <button
                    style={styles.mainBtn}
                    onMouseOver={(e) => {
                      e.target.style.transform = "scale(1.08)";
                      e.target.style.boxShadow = "0 0 40px rgba(168, 85, 247, 1)";
                    }}
                    onMouseOut={(e) => {
                      e.target.style.transform = "scale(1)";
                      e.target.style.boxShadow = "0 0 20px rgba(168, 85, 247, 0.6)";
                    }}
                >
                    ⬇ Download Resume
                </button>
            </a>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>
          <img
            src={profile}
            alt="profile"
            style={styles.image}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          />
        </div>

      </div>
    </section>
  );
}

const styles = {
  hero: {
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: `
  radial-gradient(circle at 20% 30%, rgba(168,85,247,0.15), transparent 40%),
  linear-gradient(135deg, #0a0a14, #1a0b2e, #0a0a14)
`,
  color: "white",
  padding: "20px",
  paddingTop: "100px",
},

  glow: {
  position: "absolute",
  width: "500px",
  height: "500px",
  background: "#a855f7",
  filter: "blur(150px)",
  top: "-100px",
  left: "-100px",
  opacity: 0.3,
},

  grid: {
  position: "absolute",
  width: "100%",
  height: "100%",
  backgroundImage: `
    linear-gradient(rgba(168, 85, 247, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(168, 85, 247, 0.08) 1px, transparent 1px)
  `,
  backgroundSize: "60px 60px",
  top: 0,
  left: 0,
  zIndex: 0,
  opacity: 0.3,
},
  container: {
  position: "relative",
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  maxWidth: "1000px",
  width: "100%",
  gap: "20px",
  flexWrap: "wrap",
},
  left: {
    flex: 1,
    maxWidth: "500px", 
  },
  intro: {
    color: "#ccc",
    fontSize: "1.2rem",
  },
  role: {
  fontSize: "1.8rem",
  color: "#c084fc",
  marginTop: "10px",
  fontWeight: "bold",
},
  name: {
  fontSize: "3.5rem",
  fontWeight: "bold",
  background: "linear-gradient(90deg, #a855f7, #ec4899)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
},
  highlight: {
    color: "#a855f7",
    textShadow: "0 0 8px rgba(168, 85, 247, 0.3)",
  },
  title: {
    fontSize: "1.8rem",
    color: "#c084fc",
  },
  desc: {
  color: "#bbb",
  marginTop: "15px",
  fontSize: "1rem",
},
  buttons: {
    marginTop: "25px",
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",   
 
  },
 mainBtn: {
  background: "linear-gradient(90deg, #a855f7, #ec4899)",
  border: "none",
  padding: "14px 28px",
  color: "white",
  borderRadius: "30px",
  cursor: "pointer",
  fontWeight: "500",
  fontSize: "15px",
  boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)",
  transition: "all 0.3s ease",
},
  right: {
    flex: 1,
    display: "flex",
    justifyContent: "center",
  },
  image: {
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0 0 40px rgba(168, 85, 247, 0.7)",
    border: "3px solid rgba(168, 85, 247, 0.5)",
    transition: "0.3s",
    filter: "brightness(0.95) contrast(1.05)",
},
};

export default Hero;