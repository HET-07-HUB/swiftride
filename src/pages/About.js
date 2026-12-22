import "./About.css";

import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosRadio } from "react-icons/io";
import { FaRegBuilding } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineHeadset } from "react-icons/md";

function About() {
  return (
    <>
      <div className="about">
        <div className="container">
          <div className="about-page flex ">
            <div className="about-txt">
              <h2>About Us</h2>
              <h1>We reimagine the way the city moves for the better.</h1>
              <p>
                Movement is what we power. It is our lifeblood. It runs through
                our veins. It is what gets us out of bed each morning. It pushes
                us to constantly reimagine how we can move better. For you. For
                all the places you want to go. For all the things you want to
                get.
              </p>
              <div className="about-link flex gap-40">
                <Link
                  className="about1-link flex flex-align gap-10"
                  style={{ color: "#0866E9" }}
                >
                  <span>Explore our ride options</span>
                  <FaArrowRightLong className="about1-arrow" />
                </Link>
                <Link className="about1-link flex flex-align gap-10">
                  <span>Read our leadership letter</span>
                  <FaArrowRightLong className="about1-arrow" />
                </Link>
              </div>
            </div>

            <div className="image-div">
              <img
                src={require("../assets/about-hero.png")}
                alt="hero-img"
                className="about-image"
              ></img>
            </div>
          </div>
        </div>
      </div>

      <div className="about2">
        <div className="container">
          <div>
            <h2>Our impact on everyday movement</h2>
          </div>

          <div className="cards flex  gap-20">
            <div className="about-card">
              <img
                src={require("../assets/car.png")}
                alt="car-img"
                className="about2-img"
              ></img>
              <div className="card-txt">
                <h3>Rides For Everyone</h3>
                <p>
                  On-demand Bike, Auto, Mini, and Sedan travel built for
                  everyday city commuting with upfront, transparent pricing.
                </p>
              </div>
            </div>

            <div className="about-card">
              <img
                src={require("../assets/oppo.png")}
                alt="car-img"
                className="about2-img"
              ></img>
              <div className="card-txt">
                <h3>Opportunity for drivers</h3>
                <p>
                  Flexible earnings, immediate payouts, and local support for
                  thousands of independent driver partners.
                </p>
              </div>
            </div>

            <div className="about-card">
              <img
                src={require("../assets/sustain.png")}
                alt="car-img"
                className="about2-img"
              ></img>
              <div className="card-txt">
                <h3>Sustainable cities</h3>
                <p>
                  Partnering with local EV operators and CNG fleets to reduce
                  urban congestion and carbon footprint.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="about3">
        <div className="container">
          <div className="about3-safety">
            <h2>Safety & Community</h2>
          </div>
          <div className="about3-content flex gap-40">
            <div className="img-about3">
              <img
                src={require("../assets/about3-img.png")}
                alt="about3-img"
                className="about3-img"
              ></img>
              <div className=" img-txt flex flex-align gap-10">
                <IoIosRadio className="img-icon"/>
                <span>Live Trip Sharing • SOS Support</span>
              </div>
            </div>
            <div className="about3-txt">
              <h3>Your safety drives us</h3>
              <p>
                From mandatory driver background verification to real-time GPS
                tracking and 24/7 in-app emergency assistance, we keep you safe
                on every journey.
              </p>
              <Link className="flex flex-align gap-10" to="/safety">
                <span>See Our Safety Standards</span>
                <FaArrowRightLong />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="about4">
        <div className="container">
          <div className="info">
            <div className="info-head">
              <h2>Company Info & Office Address</h2>
              <div>SwiftRide Mobility Private Limited • Surat, Gujarat</div>
            </div>

            <div className="info-content flex flex-align">
              <div className="info-card flex">
                <FaRegBuilding className="info-icon" />
                <h3>Company Info</h3>
                <div>SwiftRide Mobility Pvt. Ltd.</div>
                <div>Founded 2024 • Urban Ride-Hailing</div>
                <div>CIN: U63090GJ2024PTC148201</div>
              </div>

              <div className="info-card flex">
                <CiLocationOn className="info-icon" />
                <h3>Office Address</h3>
                <div>304-305, Prime Business Hub</div>
                <div>Near Katargam Circle, Surat - 395004</div>
                <div>Mon - Sat • 9:00 AM - 6:00 PM</div>
              </div>

              <div className="info-card flex">
                <MdOutlineHeadset className="info-icon" />
                <h3>Contact & Support</h3>
                <div>Support@swiftride.com</div>
                <div>partners@swiftride.com</div>
                <div>+91 261-450-8800 • 24/7 In-App Help</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
