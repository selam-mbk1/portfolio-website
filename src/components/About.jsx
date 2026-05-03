import profile from "../assets/profile.jpg";
function About() {
  return (
    <section id="about" style={styles.section}>
      <h2 style={styles.title}>About Me</h2>

      <div style={styles.container}>
        
        {/* LEFT IMAGE */}
        <div
  style={styles.imageWrapper}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "scale(1.05)";
    e.currentTarget.style.boxShadow = "0 0 60px rgba(236, 72, 153, 0.6)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "scale(1)";
    e.currentTarget.style.boxShadow = "0 0 40px rgba(168, 85, 247, 0.4)";
  }}
>
          <img
            src={profile} 
            alt="Selamawit"
            style={styles.image}
          />
        </div>

        {/* RIGHT CONTENT */}
        <div style={styles.content}>
          <h3 style={styles.name}>
            I'm Selamawit Basaznew
          </h3>

          <p style={styles.role}>
            Full-Stack Developer & Data Scientist
          </p>

          <p style={styles.text}>
            I’m a third-year Software Engineering student at Adama Science and Technology University and a passionate developer who enjoys building clean, user-focused digital solutions.
          </p>

          <p style={styles.text}>
            Beyond technical work, I am an active member of the ASTU STEM Club.
    
          </p>
          <p style={styles.text}>
            My goal is to build a technology company that solves real-world problems and creates meaningful impact.
          </p>
          {/* SKILL BUTTONS */}
          <div style={styles.skills}>
            <div
  style={styles.skill}
  onMouseOver={(e) => {
    e.currentTarget.style.background = "#a855f7";
    e.currentTarget.style.color = "white";
    e.currentTarget.style.boxShadow = "0 0 15px #a855f7";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.color = "#a855f7";
    e.currentTarget.style.boxShadow = "none";
  }}
>
  Web Development
</div>
            <div
  style={styles.skill}
  onMouseOver={(e) => {
    e.currentTarget.style.background = "#a855f7";
    e.currentTarget.style.color = "white";
    e.currentTarget.style.boxShadow = "0 0 15px #a855f7";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.color = "#a855f7";
    e.currentTarget.style.boxShadow = "none";
  }}
>
  Data Science
</div>
            <div
  style={styles.skill}
  onMouseOver={(e) => {
    e.currentTarget.style.background = "#a855f7";
    e.currentTarget.style.color = "white";
    e.currentTarget.style.boxShadow = "0 0 15px #a855f7";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.color = "#a855f7";
    e.currentTarget.style.boxShadow = "none";
  }}
>
  Problem Solving
</div>
          </div>

        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    color: "white",
  },

  title: {
    textAlign: "center",
    fontSize: "2.5rem",
    marginBottom: "50px",
    color: "#fff",
  },

  container: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: "100px",
  },

  imageWrapper: {
  width: "280px",
  height: "280px",
  borderRadius: "50%",
  padding: "6px",
  
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  animation: "glow 3s ease-in-out infinite",
  overflow: "hidden",
  boxShadow: "0 0 40px rgba(168, 85, 247, 0.4)", // ✨ soft glow (not heavy)
  transition: "0.4s",
},

  image: {
  width: "100%",
  height: "100%",
  borderRadius: "50%",
  objectFit: "cover",
  
},

  content: {
    maxWidth: "500px",
  },

  name: {
    fontSize: "1.8rem",
    color: "#a855f7",
    marginBottom: "10px",
  },

  role: {
    color: "#ec4899",
    marginBottom: "20px",
    fontWeight: "bold",
  },

  text: {
    color: "#ccc",
    lineHeight: "1.7",
    marginBottom: "15px",
  },

  skills: {
    marginTop: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  skill: {
    border: "1px solid #a855f7",
    padding: "10px 15px",
    borderRadius: "25px",
    color: "#a855f7",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default About;