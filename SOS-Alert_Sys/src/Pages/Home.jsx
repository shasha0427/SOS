import Navbar from "../Components/Navbar";
import SOSButton from "../Components/SOSButton";
import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      <div className="home-container">
        <div className="home-card">

          {/* CENTER CONTENT */}
          <div className="home-center">
            <SOSButton />

            <p className="home-text">
              Press the button to send SOS alert with your location to all emergency contacts and police.
            </p>

            <div className="info-box">
              <span>🛡</span>
              <p>
                <strong>Stay Safe.</strong> Your location will be captured and shared with your emergency contacts immediately.
              </p>
            </div>

            <p className="home-footer">
              📞 No login required • 
              <span className="manage-link">
                <Link to="/contacts"> Manage Contacts →</Link>
              </span>
            </p>
          </div>

        

        </div>
      </div>
    </>
  );
}

export default Home;