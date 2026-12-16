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
                      <Link>Home</Link>
                    </li>
                    <li>
                      <Link>About Us</Link>
                    </li>
                    <li>
                      <Link>Services</Link>
                    </li>
                    <li>
                      <Link>Safety</Link>
                    </li>
                    <li>
                      <Link>Contact</Link>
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
                      <Link>Ride</Link>
                    </li>
                    <li>
                      <Link>Drive</Link>
                    </li>
                    <li>
                      <Link>Delivery</Link>
                    </li>
                    <li>
                      <Link>Business</Link>
                    </li>
                    <li>
                      <Link>Airport</Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="block3 block">
                <div className="block-head">
                  <h3>Company</h3>
                </div>
                <div className="block-list">
                  <ul>
                    <li>
                      <Link>Careers</Link>
                    </li>
                    <li>
                      <Link>Press</Link>
                    </li>
                    <li>
                      <Link>Blog</Link>
                    </li>
                    <li>
                      <Link>Sustainability</Link>
                    </li>
                    <li>
                      <Link>Partners</Link>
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
                      <Link>Terms of Service</Link>
                    </li>
                    <li>
                      <Link>Privacy Policy</Link>
                    </li>
                    <li>
                      <Link>Fare Policy</Link>
                    </li>
                    <li>
                      <Link>Help Center</Link>
                    </li>
                    <li>
                      <Link>Cookie Settings</Link>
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
