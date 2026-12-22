import { Link } from "react-router-dom";
import "./Footer.css";
import { TbLocationPin } from "react-icons/tb";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <>
      <div className="footer flex">
        <div className="container">
          <div className="f flex flex-between">
            <div className="footer1">
              <div className="footer-head flex flex-align gap-15">
                <TbLocationPin />
                <h2>SwiftRide</h2>
              </div>
              <div className="footer-txt">Riders. Ride Smart. Live Better.</div>
            </div>

            <div className="footer2 flex">
              <div className="block1 block">
                <div className="block-head">
                  <h3>Quick Links</h3>
                </div>
                <div className="block-list">
                  <ul>
                    <li>
                      <Link to="/">Home</Link>
                    </li>
                    <li>
                      <Link to="/about">About Us</Link>
                    </li>
                    <li>
                      <Link to="/service">Services</Link>
                    </li>
                    <li>
                      <Link to="/safety">Safety</Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="block2 block">
                <div className="block-head">
                  <h3>Services</h3>
                </div>
                <div className="block-list">
                  <ul>
                    <li>
                      <Link to="/ride">Ride</Link>
                    </li>
                    <li>
                      <Link to="drive">Drive</Link>
                    </li>
                    <li>
                      <Link to="delivery">Delivery</Link>
                    </li>
                    <li>
                      <Link to="airport">Airport</Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="block4 block">
                <div className="block-head">
                  <h3>Legal & Support</h3>
                </div>
                <div className="block-list">
                  <ul>
                    <li>
                      <Link to="terms">Terms of Service</Link>
                    </li>
                    <li>
                      <Link to="privacy">Privacy Policy</Link>
                    </li>
                    <li>
                      <Link to="cancellation">Cancellation Policy</Link>
                    </li>
                    <li>
                      <Link to="contact">Help Center</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="footer3">
              <div className="footer3-txt">
                <h3>Social Media</h3>
              </div>

              <div className="footer3-icon">
                <Link>
                  <FaFacebook className="social-icon" />
                </Link>
                <Link>
                  <FaTwitter className="social-icon" />
                </Link>
                <Link>
                  <FaInstagram className="social-icon" />
                </Link>
                <Link>
                  <FaYoutube className="social-icon" />
                </Link>
                <Link>
                  <FaLinkedin className="social-icon" />
                </Link>
              </div>

              <div className="footer3-down">
                <h3>Download App</h3>
                <div className="footer3-img flex">
                  <Link>
                    <img
                      src={require("../assets/app-store-clean.png")}
                      alt="App-Store"
                      className="download-img"
                    />
                  </Link>
                  <Link>
                    <img
                      src={require("../assets/play-store-clean.png")}
                      alt="Play-Store"
                      className="download-img"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;
