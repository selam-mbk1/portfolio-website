import { useEffect, useState } from "react"; //

function Admin() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/messages")
      .then((res) => res.json())
      .then((data) => setMessages(data));
  }, []);

  return (
    <div style={{ padding: "40px", color: "white" }}>
      <h2>Admin Dashboard</h2>

      {messages.map((msg, index) => (
        <div key={index}>
          <p>{msg.name}</p>
          <p>{msg.email}</p>
          <p>{msg.message}</p>
        </div>
      ))}
    </div>
  );
}

export default Admin;