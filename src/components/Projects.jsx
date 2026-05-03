function Projects() {
  const projectList = [
 {
  title: "ASTU Complaint Management System",
  desc: "Web app for efficiently managing and tracking student complaints.",
  tech: "Frontend",
  github: "https://github.com/selam-mbk1/astu-smart-complaint-system",
},
{
  title: "Sitemind-AI",
  desc: "AI chatbot delivering context-aware answers from documents and web data.",
  tech: "Django, React, Tailwind CSS, MySQL, Groq API",
  github: "https://github.com/selam-mbk1/sitemind-ai",
},
{
  title: "SkillSwap Platform",
  desc: "Platform for users to exchange skills through interactive web features.",
  tech: "TypeScript, Vanilla JavaScript, HTML, CSS, Custom Router, REST APIs",
  github: "https://github.com/ASTU-STEM/skill-swap",
},
{
  title: "Task Manager Web Application",
  desc: "Django app for creating, organizing, and managing daily tasks.",
  tech: "Django, Python, SQLite/MySQL, Bootstrap, HTML, CSS",
  github: "https://github.com/selam-mbk1/task_manager",
},
{
  title: "Inventory Management System",
  desc: "System for tracking stock levels, products, and inventory transactions.",
  tech: "Java",
  github: "https://github.com/selam-mbk1/inventory-management-system",
},
{
  title: "Express MVC App",
  desc: "Backend API built with Express using structured MVC architecture.",
  tech: "Node.js / Express",
  github: "https://github.com/selam-mbk1/express-mvc-backend",
},
{
  title: "Task Tracker",
  desc: "React app for managing daily tasks with a clean interface.",
  tech: "React",
  github: "https://github.com/selam-mbk1/task-tracker",
},
{
  title: "Titanic Data Analysis with Pandas",
  desc: "Data analysis project uncovering survival patterns in the Titanic dataset.",
  tech: "Python, Pandas, Jupyter Notebook, Google Colab",
  github: "https://github.com/selam-mbk1/titanic-data-analysis-pandas2",
},
{
  title: "Brazilian E-Commerce Data Analysis (Olist Dataset)",
  desc: "Analysis of e-commerce data to reveal customer and revenue insights.",
  tech: "Python, Pandas, NumPy, Matplotlib, Google Colab",
  github: "https://github.com/selam-mbk1/olist-ecommerce-data-analysis",
},
];


  return (
    <section id="projects" style={styles.projects}>
      <h2 style={styles.title}>My Projects</h2>

      <div style={styles.container}>
        {projectList.map((project, index) => (
  <div
    key={index}
    style={styles.card}
    onMouseOver={(e) => {
  e.currentTarget.style.transform = "translateY(-8px) scale(1.02)";
  e.currentTarget.style.boxShadow = "0 10px 25px rgba(168, 85, 247, 0.4)";
}}
onMouseOut={(e) => {
  e.currentTarget.style.transform = "translateY(0) scale(1)";
  e.currentTarget.style.boxShadow = "none";
}}
  >
    <h3 style={styles.cardTitle}>{project.title}</h3>
    <p style={styles.cardDesc}>{project.desc}</p>

    {/*  TECH */}
    <p style={styles.tech}>{project.tech}</p>

    {/*  GITHUB BUTTON */}
    <div style={styles.buttons}>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        style={styles.btn}
      >
        View Code
      </a>
    </div>
  </div>
))}
      </div>
    </section>
  );
}

const styles = {
  projects: {
    padding: "80px 20px",
    color: "white",
    textAlign: "center",
  },
  title: {
    fontSize: "2.5rem",
    color: "#a855f7",
    marginBottom: "30px",
  },
  container: {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "30px",
},
  card: {
  background: "rgba(255, 255, 255, 0.05)",
  backdropFilter: "blur(10px)",
  padding: "20px",
  borderRadius: "15px",
  width: "260px",
  transition: "all 0.3s ease",
  border: "1px solid rgba(168, 85, 247, 0.2)",
},
  buttons: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
  },
  btn: {
  background: "linear-gradient(135deg, #a855f7, #ec4899)",
  border: "none",
  padding: "8px 14px",
  color: "white",
  borderRadius: "20px",
  cursor: "pointer",
  fontSize: "0.85rem",
  transition: "0.3s",
},
  btnOutline: {
    background: "transparent",
    border: "1px solid #a855f7",
    padding: "8px 12px",
    color: "#a855f7",
    borderRadius: "5px",
    cursor: "pointer",
  },
  tech: {
  fontSize: "0.8rem",
  color: "#ec4899",
  marginTop: "5px",
},
};

export default Projects;