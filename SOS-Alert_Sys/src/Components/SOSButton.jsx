import { useState } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./SOSButton.css";


emailjs.init("VgbHtRLqGMIaZuhny");

function SOSButton() {
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSOSClick = () => setShowConfirm(true);
  const cancelSOS = () => setShowConfirm(false);

  const confirmSOS = () => {
    setShowConfirm(false);
    sendSOS();
  };

  const sendSOS = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation not supported");
      return;
    }

    toast.info("📍 Getting your location...");

    let watchId = null;
    let bestCoords = null;
    let attempts = 0;
    let sent = false;

    const sendAllAlerts = (coords) => {
      if (sent) return;
      sent = true;

      if (watchId) navigator.geolocation.clearWatch(watchId);

      const { latitude, longitude, accuracy } = coords;
      const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

      // 📧 GET EMAILS
      let storedEmails =
        JSON.parse(localStorage.getItem("contacts")) || [];

      const policeEmail = "police@example.com";

      // ensure police email always included
      if (!storedEmails.includes(policeEmail)) {
        storedEmails.push(policeEmail);
      }

      // 🔥 SEND EMAIL TO ALL
      storedEmails.forEach((email) => {
        emailjs
          .send("service_88fa34b", "template_dyvwj2n", {
            to_email: email,
            latitude,
            longitude,
            map_link: mapLink,
            accuracy: `${accuracy.toFixed(0)} meters`,
          })
          .then(() => {
            toast.success(`📧 Sent to ${email}`);
          })
          .catch((err) => {
            console.error(err);
            toast.error(`❌ Failed: ${email}`);
          });
      });

      toast.success("🚨 SOS Alert Sent Successfully!");

      // 🌐 BACKEND (optional)
      fetch("http://localhost:5000/api/sos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          latitude,
          longitude,
          mapLink,
          emails: storedEmails,
        }),
      });
    };

    // 🔹 FALLBACK TIMER
    const fallbackTimer = setTimeout(() => {
      if (!sent) {
        navigator.geolocation.getCurrentPosition(
          (pos) => sendAllAlerts(pos.coords),
          (err) => {
            console.error("Fallback Error:", err);
            toast.error("❌ Location failed: " + err.message);
          },
          {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0,
          }
        );
      }
    }, 8000);

    // 🔹 PRIMARY (HIGH ACCURACY)
    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        attempts++;

        const { accuracy } = pos.coords;

        // pick best accuracy
        if (!bestCoords || accuracy < bestCoords.accuracy) {
          bestCoords = pos.coords;
        }

        // stop when good accuracy OR enough attempts
        if (accuracy <= 50 || attempts >= 5) {
          clearTimeout(fallbackTimer);
          sendAllAlerts(bestCoords);
        }
      },
      (err) => {
        console.error("Watch Error:", err);
        toast.error("⚠️ Location error: " + err.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );
  };

  return (
    <div className="sos-container">
      <ToastContainer position="top-right" theme="dark" />

      <button className="sos-btn" onClick={handleSOSClick}>
        🚨 <br />
        SEND NOW <br />
        SOS
      </button>
      <p className="sos-text">
  Click the SOS button to send your location
</p>
      

      {showConfirm && (
        <div className="confirm-box">
          <p>⚠️ Are you sure you want to send an SOS alert?</p>

          <div className="confirm-actions">
            <button className="confirm-yes" onClick={confirmSOS}>
              YES, SEND
            </button>
            <button className="confirm-no" onClick={cancelSOS}>
              CANCEL
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SOSButton;