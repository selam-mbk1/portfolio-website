import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";

function Skills() {
  return (
    <section id="skills" style={styles.section}>
      <h2 style={styles.title}>My Skills</h2>

      <div style={styles.container}>
        {/* Web Design */}
        <div
  style={styles.column}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 0 25px rgba(168,85,247,0.5)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
          <h3 style={styles.heading}>Web Design</h3>
          <p style={styles.p}>UI/UX Design</p>
          <p style={styles.p}>Responsive Design</p>
          <p style={styles.p}>Wireframing</p>
          <p style={styles.p}>User Research</p>
        </div>

        {/* Frontend */}
        <div
  style={styles.column}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 0 25px rgba(168,85,247,0.5)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
          <h3 style={styles.heading}>Frontend</h3>
          <p style={styles.p}>JavaScript</p>
          <p style={styles.p}>ReactJS</p>
          <p style={styles.p}>NextJS</p>
          <p style={styles.p}>CSS3</p>
        </div>

        {/* Backend */}
        <div
  style={styles.column}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 0 25px rgba(168,85,247,0.5)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
          <h3 style={styles.heading}>Backend</h3>
          <p style={styles.p}>NodeJS</p>
          <p style={styles.p}>MongoDB</p>
          <p style={styles.p}>ExpressJS</p>
          <p style={styles.p}>APIs</p>
        </div>

        {/* Soft Skills */}
        <div
  style={styles.column}
  onMouseOver={(e) => {
    e.currentTarget.style.transform = "translateY(-8px)";
    e.currentTarget.style.boxShadow = "0 0 25px rgba(168,85,247,0.5)";
  }}
  onMouseOut={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.boxShadow = "none";
  }}
>
          <h3 style={styles.heading}>Soft Skills</h3>
          <p style={styles.p}>Communication</p>
          <p style={styles.p}>Collaboration</p>
          <p style={styles.p}>Leadership</p>
          <p style={styles.p}>Problem Solving</p>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "100px 20px",
    color: "white",
    textAlign: "center",
  },

  title: {
    fontSize: "2.5rem",
    color: "#a855f7",
    marginBottom: "50px",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "30px",
    maxWidth: "1000px",
    margin: "auto",
    
  },

  column: {
  textAlign: "left",
  padding: "25px",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.02)",
  transition: "all 0.3s ease",
  cursor: "pointer",
},

  heading: {
    color: "#ec4899",
    marginBottom: "15px",
    fontSize: "1.2rem",
  },
  p: {
  color: "#ccc",
  margin: "6px 0",
  fontSize: "0.95rem",
},
};
export default Skills;