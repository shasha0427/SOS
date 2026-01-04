import { useState } from "react";
import emailjs from "emailjs-com";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./SOSButton.css";

/* Initialize EmailJS */
emailjs.init("VgbHtRLqGMIaZuhny"); // your PUBLIC KEY

function SOSButton() {
  const [showConfirm, setShowConfirm] = useState(false);

  // Show confirmation
  const handleSOSClick = () => {
    setShowConfirm(true);
  };

  // Cancel SOS
  const cancelSOS = () => {
    setShowConfirm(false);
  };

  // Confirm SOS
  const confirmSOS = () => {
    setShowConfirm(false);
    sendSOS();
  };

  /* 🔥 ACCURATE + FALLBACK LOCATION LOGIC */
  const sendSOS = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by this browser");
      return;
    }

    toast.info("📍 Getting your location...", {
      autoClose: 3000,
    });

    let watchId = null;
    let bestCoords = null;
    let attempts = 0;
    let sent = false;

    const sendEmail = (coords) => {
      if (sent) return;
      sent = true;

      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }

      const { latitude, longitude, accuracy } = coords;

      const mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

      const templateParams = {
        latitude,
        longitude,
        map_link: mapLink,
        accuracy: `${accuracy.toFixed(0)} meters`,
      };

    

      emailjs
        .send(
          "service_88fa34b",
          "template_dyvwj2n",
          templateParams
        )
        .then(() => {
          toast.success(
            `🚨 SOS SENT SUCCESSFULLY!\nAccuracy: ${accuracy.toFixed(0)} meters`,
            { autoClose: 5000 }
          );
        })
        .catch((error) => {
          console.error("EmailJS Error:", error);
          toast.error("❌ Failed to send SOS email");
        });
    };

    // 🔹 FALLBACK (guarantees location)
    const fallbackTimer = setTimeout(() => {
      if (!sent) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            sendEmail(position.coords);
          },
          () => {
            toast.error(
              "Location access failed. Please enable GPS and allow location permission."
            );
          },
          {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0,
          }
        );
      }
    }, 8000);

    // 🔹 PRIMARY: wait for better accuracy
    watchId = navigator.geolocation.watchPosition(
      (position) => {
        attempts++;
        const { accuracy } = position.coords;

        if (!bestCoords || accuracy < bestCoords.accuracy) {
          bestCoords = position.coords;
        }

        if (accuracy <= 50 || attempts >= 5) {
          clearTimeout(fallbackTimer);
          sendEmail(bestCoords);
        }
      },
      () => {
        // ignore watch errors
      },
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 20000,
      }
    );
  };

  return (
    <div className="sos-container">
      {/* Toast Container */}
      <ToastContainer position="top-right" theme="dark" />

      {/* SOS Button */}
      <button className="sos-btn" onClick={handleSOSClick}>
        🚨 <br />
        SEND NOW <br />
        SOS
      </button>

      {/* Confirmation UI */}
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
