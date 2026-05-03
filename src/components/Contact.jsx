import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from "react-icons/fa";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  
  const handleSubmit = async () => {
    setLoading(true);

    try {
      // simulate sending
      await new Promise((resolve) => setTimeout(resolve, 1000));

      alert("Message sent successfully");

      // CLEAR FORM
      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {
      console.error(error);
      alert("Error sending message");
    }

    setLoading(false);
  };

  return (
    <section id="contact" style={styles.section}>
      <h2 style={styles.title}>Contact Me</h2>

      {/* FORM */}
      <div style={styles.container}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          style={styles.input}
          onChange={handleChange}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 10px #a855f7")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
          value={formData.name}
        />

        <input
          type="email"
          name="email"
          placeholder="Your email"
          style={styles.input}
          onChange={handleChange}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 10px #a855f7")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
          value={formData.email}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          style={styles.textarea}
          onChange={handleChange}
          onFocus={(e) => (e.target.style.boxShadow = "0 0 10px #a855f7")}
          onBlur={(e) => (e.target.style.boxShadow = "none")}
          value={formData.message}
        />

        <button
          style={styles.button}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = "scale(1.05)";
            e.currentTarget.style.boxShadow = "0 0 20px #ec4899";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Sending..." : "Send Message"}
        </button>
      </div>

      {/* SOCIAL ICONS */}
      <div style={styles.socials}>
        <a
          href="https://github.com/selam-mbk1"
          target="_blank"
          style={styles.icon}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#ec4899";
            e.currentTarget.style.transform = "scale(1.3)";
            e.currentTarget.style.textShadow = "0 0 10px #ec4899";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#a855f7";
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/selamawit-basaznew-062372296/"
          target="_blank"
          style={styles.icon}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#ec4899";
            e.currentTarget.style.transform = "scale(1.3)";
            e.currentTarget.style.textShadow = "0 0 10px #ec4899";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#a855f7";
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          <FaLinkedin />
        </a>

        <a
          href="https://www.instagram.com/selam_mbk/"
          target="_blank"
          style={styles.icon}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#ec4899";
            e.currentTarget.style.transform = "scale(1.3)";
            e.currentTarget.style.textShadow = "0 0 10px #ec4899";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#a855f7";
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          <FaInstagram />
        </a>

        <a
          href="mailto:selamawitbasaznew@gmail.com"
          target="_blank"
          style={styles.icon}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "#ec4899";
            e.currentTarget.style.transform = "scale(1.3)";
            e.currentTarget.style.textShadow = "0 0 10px #ec4899";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "#a855f7";
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.textShadow = "none";
          }}
        >
          <FaEnvelope />
        </a>
      </div>

      <p style={styles.footerText}>
        © 2026 Selamawit — Built with 💜
      </p>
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
    fontSize: "2rem",
    color: "#a855f7",
    marginBottom: "30px",
  },

  container: {
    maxWidth: "500px",
    margin: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  input: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #a855f7",
    background: "#111122",
    color: "white",
    outline: "none",
    transition: "0.3s",
  },

  textarea: {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #a855f7",
    background: "#111122",
    color: "white",
    minHeight: "120px",
    outline: "none",
    transition: "0.3s",
  },

  button: {
    marginTop: "10px",
    background: "linear-gradient(90deg, #a855f7, #ec4899)",
    border: "none",
    padding: "12px",
    color: "white",
    borderRadius: "25px",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },

  socials: {
    marginTop: "40px",
    display: "flex",
    justifyContent: "center",
    gap: "20px",
  },

  icon: {
    fontSize: "26px",
    color: "#a855f7",
    transition: "all 0.3s ease",
    cursor: "pointer",
  },

  footerText: {
    marginTop: "30px",
    color: "#888",
    fontSize: "0.9rem",
  },
};

export default Contact;