import { Link } from "react-router-dom";
import "./Home.css";
import { MdPeopleAlt, MdPersonAddAlt1 } from "react-icons/md";
import { FaCar, FaTrophy, FaChartPie, FaCheckCircle, FaHeadset } from "react-icons/fa";
import { FaArrowRightLong, FaLocationDot, FaCalculator } from "react-icons/fa6";
import { RiSteeringFill, RiShieldFlashLine } from "react-icons/ri";
import { IoShieldCheckmark, IoPerson, IoCalendar } from "react-icons/io5";
import { BsLightningFill } from "react-icons/bs";

function Home() {
  return (
    <>
      <main>
        <section className="hero1">
          <div className="home1 flex">
            <div className="hero-text">
              <h1>
                Your City.
                <br />
                <span>
                  Your Ride.<span style={{ color: "#056dfd" }}> Your Way.</span>
                </span>
              </h1>
              <p>
                Fast, affordable rides with trusted drivers, right when you need
                them.
              </p>
              <div className="hero-link flex">
                <Link to="/ride" className="link-1 flex">
                  <div className="book flex">
                    <FaCar className="icon" />
                    <span>Book a Ride</span>
                  </div>
                  <FaArrowRightLong className="icon arrow" />
                </Link>
                <Link to="/drive" className="link-2 flex">
                  <RiSteeringFill className="wheel" />
                  <span>Ride With Us</span>
                </Link>
              </div>
            </div>

            <div className="form">
              <form>
                <div style={{ textAlign: "center", paddingBottom: "15px" }}>
                  <h3 className="flex flex-align" style={{ color: "#0866E9" , justifyContent: "center"}}>
                    <FaCalculator className="calc"/>Quick Fare
                    Estimator
                  </h3>
                </div>

                <div className="form-fields1">
                  <input type="text" placeholder="Pickup" />
                  <input type="text" placeholder="Drop-Off" />
                  <input type="text" placeholder="Distance (km)" />
                  <input type="submit" value="Check Fares" />
                </div>

                <div className="form-fields2 flex"></div>
              </form>
            </div>
          </div>
        </section>

        <section className="home2">
          <div className="container">
            <div className="boxes flex flex-between">
              <div className="box box1 flex">
                <div className="home2-icon flex">
                  <MdPeopleAlt className="happy h2-icon" />
                </div>
                <div className="home2-txt flex">
                  <h2 className="home2-title">50K+</h2>
                  <p className="home2-text">Happy Riders</p>
                </div>
              </div>

              <div className="box box2 flex">
                <div className="home2-icon flex">
                  <IoShieldCheckmark className="driver h2-icon" />
                </div>
                <div className="home2-txt flex">
                  <h2 className="home2-title">5K+</h2>
                  <p className="home2-text">Verified Drivers</p>
                </div>
              </div>

              <div className="box box3 flex">
                <div className="home2-icon flex">
                  <FaTrophy className="h2-icon ride" />
                </div>
                <div className="home2-txt flex">
                  <h2 className="home2-title">200K+</h2>
                  <p className="home2-text">Ride Completed</p>
                </div>
              </div>

              <div className="box box4 flex">
                <div className="home2-icon flex">
                  <FaChartPie className="h2-icon avg" />
                </div>
                <div className="home2-txt flex">
                  <h2 className="home2-title">~4 Min</h2>
                  <p className="home2-text">Avg. Pickup</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="moving">
          <div className="container">
            <div className="move flex">
              <div className="move1">
                <img
                  src={require("../assets/moving.avif")}
                  alt="SwiftRide hero visual"
                  className="move-img1"
                />
              </div>

              <div className="move2">
                <h2>Moving Your City Forward</h2>
                <p>
                  SwiftRide is built to make urban travel simpler, safer, and
                  more affordable for everyone. Our mission is to provide a
                  reliable and transparent ride experience in every city we
                  serve.
                </p>

                <div className="move-block flex">
                  <div className="mission flex">
                    <IoShieldCheckmark className="move-icon" />
                    <div>Transparent Pricing</div>
                  </div>

                  <div className="mission flex">
                    <BsLightningFill className="move-icon" />
                    <div>Fast Pickup</div>
                  </div>

                  <div className="mission flex">
                    <MdPeopleAlt className="move-icon" />
                    <div>Verified Drivers</div>
                  </div>
                </div>

                <div className="move-link flex">
                  <Link to="/about">Learn More</Link>
                  <FaArrowRightLong className="learn" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="choose">
          <div className="container">
            <div className="choose1">
              <h2>
                Choose the Ride that
                <span style={{ color: "#0866E9" }}>fits</span>
              </h2>
            </div>

            <div className="choose2 flex">
              <div className="choose-block flex test">
                <img
                  src={require("../assets/bike.png")}
                  alt="SwiftRide hero visual"
                  className="move-img"
                />

                <div className="choose-txt">
                  <h3>Bike</h3>
                  <div>
                    <div>
                      <IoPerson className="choose-icon" /> 1 People
                    </div>
                    <div className="auto-text a-txt2">
                      Quick & affordable rides.
                    </div>
                    <div className="auto-text a-txt3">
                      <div className="a1">
                        Base fare:<Link to="/">View rates</Link>
                      </div>
                      <div className="a1">
                        Per Km:<Link to="/">View rates</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="choose-block flex test">
                <img
                  src={require("../assets/rick.png")}
                  alt="SwiftRide hero visual"
                  className="move-img"
                />

                <div className="choose-txt">
                  <h3>Auto</h3>
                  <div>
                    <div>
                      <IoPerson className="choose-icon" /> Up to 3 People
                    </div>
                    <div className="auto-text a-txt2">
                      Perfect for short trips.
                    </div>
                    <div className="auto-text a-txt3">
                      <div className="a1">
                        Base fare:<Link to="/">View rates</Link>
                      </div>
                      <div className="a1">
                        Per Km:<Link to="/">View rates</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="choose-block flex test">
                <img
                  src={require("../assets/mini.png")}
                  alt="SwiftRide hero visual"
                  className="move-img"
                />

                <div className="choose-txt">
                  <h3>Mini</h3>
                  <div>
                    <div>
                      <IoPerson className="choose-icon" /> Up to 4 People
                    </div>
                    <div className="auto-text a-txt2">
                      Comfortable & budget-friendly.
                    </div>
                    <div className="auto-text a-txt3">
                      <div className="a1">
                        Base fare:<Link to="/">View rates</Link>
                      </div>
                      <div className="a1">
                        Per Km:<Link to="/">View rates</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="choose-block flex test">
                <img
                  src={require("../assets/car.png")}
                  alt="SwiftRide hero visual"
                  className="move-img"
                />

                <div className="choose-txt">
                  <h3>Sedan</h3>
                  <div>
                    <div>
                      <IoPerson className="choose-icon" /> Up to 4 People
                    </div>
                    <div className="auto-text a-txt2">
                      Travel in comfort.
                    </div>
                    <div className="auto-text a-txt3">
                      <div className="a1">
                        Base fare:<Link to="/">View rates</Link>
                      </div>
                      <div className="a1">
                        Per Km:<Link to="/">View rates</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="choose-link flex">
              <Link to="/" className="flex gap-10">
                <span>View All Rates</span>
                <FaArrowRightLong className="icon arrow" />
              </Link>
            </div>
          </div>
        </section>

        <section className="how">
          <div className="container">
            <div className="how-txt">
              <h2>
                How It <span style={{ color: "#0866E9" }}>Works</span>
              </h2>
            </div>

            <div className="how1">
              <div className="how-choose flex flex-align">
                <div
                  className="work"
                  style={{ backgroundColor: "#0866E9", color: "white" }}
                >
                  <MdPeopleAlt />
                  <div>For Riders</div>
                </div>

                <div className="work">
                  <RiSteeringFill />
                  <div>For Drivers</div>
                </div>
              </div>
            </div>

            <div className="how2 flex flex-align">
              <div className="riders flex">
                <div className="riders-box">
                  <FaLocationDot className="riders-icon" />
                  <div>Set Location & Compare</div>
                </div>

                <div>
                  <FaArrowRightLong className="how2-arrow" />
                </div>

                <div className="riders-box">
                  <IoCalendar className="riders-icon" />
                  <div>Book & Match</div>
                </div>

                <div>
                  <FaArrowRightLong className="how2-arrow" />
                </div>

                <div className="riders-box">
                  <FaCheckCircle className="riders-icon" />
                  <div>Track & Arrive</div>
                </div>
              </div>

              <div className="drivers flex">
                <div className="drivers-box">
                  <MdPersonAddAlt1 className="drivers-icon" />
                  <div>Sign Up & Go Online</div>
                </div>

                <div>
                  <FaArrowRightLong className="how2-arrow" />
                </div>

                <div className="drivers-box">
                  <FaCar className="drivers-icon" />
                  <div>Accept Requests</div>
                </div>

                <div>
                  <FaArrowRightLong className="how2-arrow" />
                </div>

                <div className="drivers-box">
                  <FaTrophy className="drivers-icon" />
                  <div>Complete & Earn</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="safety">
          <div className="container">
            <div className="safety-txt">
              <h2>
                Safety & <span style={{ color: "#0866E9" }}>Trust</span>
              </h2>
            </div>

            <div className="trust flex">
              <div className="trust-content flex">
                <div className="trust-box">
                  <IoShieldCheckmark className="trust-icon" />
                  <div>Verified Driver Profiles</div>
                </div>

                <div className="trust-box">
                  <FaLocationDot className="trust-icon" />
                  <div>Live Trip Tracking</div>
                </div>

                <div className="trust-box">
                  <RiShieldFlashLine className="trust-icon" />
                  <div>Upfront Fare Estimates</div>
                </div>

                <div className="trust-box" style={{ borderRight: "transparent" }}>
                  <FaHeadset className="trust-icon" />
                  <div>24/7 In-App Support</div>
                </div>
              </div>

              <div className="trust-link flex">
                <Link to="safety">
                  <span>Explore Safety</span>
                  <FaArrowRightLong className="arrow" />
                </Link>
              </div>
            </div>

            <div className="trust1 flex">
              <div className="ride-block flex flex-align">
                <div>
                  <img
                    src={require("../assets/girl.png")}
                    alt="SwiftRide hero visual"
                    className="ride-img"
                  />
                </div>
                <div className="ride-txt">
                  <h3>Ride with SwiftRide</h3>
                  <div>Book your next ride in just a few taps.</div>
                  <div className="ride-link flex flex-align">
                    <Link to="/">
                      Sign Up as Rider <FaArrowRightLong className="arrow" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="earn-block flex flex-align">
                <div>
                  <img
                    src={require("../assets/boy.png")}
                    alt="SwiftRide hero visual"
                    className="ride-img"
                  />
                </div>
                <div className="ride-txt">
                  <h3>Earn with CityRide</h3>
                  <div>Be Your Own Boss. Drive with us today.</div>
                  <div className="ride-link flex flex-align">
                    <Link to="/">
                      Register as Driver <FaArrowRightLong className="arrow" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export default Home;