import { useEffect, useState } from "react";
import Navbar from "../Components/Navbar";
import "./History.css";

function History() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/alerts")
      .then((res) => res.json())
      .then((data) => setAlerts(data.alerts));
  }, []);

  return (
    <>
      <Navbar />

      <div className="history-container">
        <h2>SOS History</h2>

        {alerts.map((a) => (
          <div key={a.id} className="history-card">
            <p>Time: {a.time}</p>
            <a href={a.mapLink} target="_blank">View Location</a>
            <p>Emails: {a.emails?.join(", ")}</p>
          </div>
        ))}
      </div>
    </>
  );
}

export default History;