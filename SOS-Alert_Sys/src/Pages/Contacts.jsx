import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import "./Contacts.css";

function Contacts() {
  const [contacts, setContacts] = useState([]);
  const [email, setEmail] = useState("");

  // 🔥 Default police email
  const defaultPolice = "police@example.com";

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("contacts")) || [];

    // Ensure police email always exists
    if (!data.includes(defaultPolice)) {
      data.push(defaultPolice);
      localStorage.setItem("contacts", JSON.stringify(data));
    }

    setContacts(data);
  }, []);

  const addContact = () => {
    if (!email) {
      return alert("Enter email");
    }

    // 📧 Email validation
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return alert("Enter valid email");
    }

    if (contacts.includes(email)) {
      return alert("Email already exists");
    }

    const updated = [...contacts, email];

    setContacts(updated);
    localStorage.setItem("contacts", JSON.stringify(updated));

    setEmail("");
  };

  const deleteContact = (i) => {
    const emailToDelete = contacts[i];

    // ❌ Prevent deleting police email
    if (emailToDelete === defaultPolice) {
      return alert("Cannot delete police email");
    }

    const updated = contacts.filter((_, index) => index !== i);

    setContacts(updated);
    localStorage.setItem("contacts", JSON.stringify(updated));
  };

  return (
    <>
      <Navbar />

      <div className="contacts-container">
        <h2>📧 Emergency Email Contacts</h2>

        <div className="form">
          <input
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={addContact}>Add</button>
        </div>

        {contacts.map((email, i) => (
          <div key={i} className="card">
            <div>
              📧 {email}
              {email === defaultPolice && " (Police)"}
            </div>

            <button onClick={() => deleteContact(i)}>❌</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Contacts;