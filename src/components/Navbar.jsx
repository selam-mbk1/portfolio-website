function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2
        style={styles.logo}
        onMouseOver={(e) => (e.target.style.color = "#ec4899")}
        onMouseOut={(e) => (e.target.style.color = "#a855f7")}
      >
        Portifolio
</h2>

      <ul style={styles.menu}>
            <li><a href="#home" style={styles.link}>Home</a></li>
            <li><a href="#about" style={styles.link}>About</a></li>
            <li><a href="#skills" style={styles.link}>Skills</a></li>
            <li><a href="#projects" style={styles.link}>Projects</a></li>
            <li><a href="#contact" style={styles.link}>Contact</a></li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    background: "transparent",
    position: "fixed",
    top: 0,
    left: 0,
    top: 0,
    width: "100%",
    zIndex: 10,
    color: "white",
    
  },
  logo: {
  color: "#a855f7",
  fontWeight: "bold",
  fontSize: "1.5rem",
  textShadow: "0 0 10px #a855f7",
  },
  menu: {
    display: "flex",
    gap: "20px",
    listStyle: "none",
  },
  link: {
    color: "white",
    textDecoration: "none",
  },//
};

export default Navbar;