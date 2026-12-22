import "./Ride.css";
import { TbSquareDotFilled } from "react-icons/tb";
import { FaDotCircle } from "react-icons/fa";
import { FaClock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaCalendarDay } from "react-icons/fa";


function Ride() {
  return (
    <main>
      <div className="rides-page">
        <div className="container">
          <div className="ride-page flex">
            <div className="rides">
              <h2>Where To?</h2>

              <form className="form-ride">
                <div className="ride-form">
                  <TbSquareDotFilled className="ride-icon" />
                  <input type="text" placeholder="Pickup location" className="ride-input" />
                </div>
                <div className="ride-form">
                  <FaDotCircle className="ride-icon" />
                  <input type="text" placeholder="Dropoff location " className="ride-input"/>
                </div>
              </form>

              <div className="time-option flex flex-align">
                <div className="now flex flex-align" style={{ flex: "1" }}>
                  <FaClock className="time-icon" />
                  <div className="pick flex">Now</div>
                </div>

                <div className="schedule flex flex-align" style={{ flex: "1" }}>
                  <FaCalendarDay className="time-icon" />
                  <div className="pick flex">Schedule</div>
                </div>
              </div>

              <div className="select">
                <div className="select-txt">
                  <h3>Select Vehicle</h3>
                </div>

                <div className="option">
                  <div className="option-content flex">
                    <img src={require("../assets/bike.png")}
                      alt="SwiftRide hero visual"
                      className="option-img"></img>

                    <div className="option-txt flex">
                      <span className="option-head">Bike</span>
                      <span>Quick & Solo</span>
                    </div>

                    <div className="option-link">
                      <Link>Select</Link>
                    </div>
                  </div>

                  <div className="option-content flex">
                    <img src={require("../assets/rick.png")}
                      alt="SwiftRide hero visual"
                      className="option-img"></img>

                    <div className="option-txt flex">
                      <span className="option-head">Auto</span>
                      <span>Perfect For Short Trips</span>
                    </div>

                    <div className="option-link">
                      <Link>Select</Link>
                    </div>
                  </div>

                  <div className="option-content flex">
                    <img src={require("../assets/mini.png")}
                      alt="SwiftRide hero visual"
                      className="option-img"></img>

                    <div className="option-txt flex">
                      <span className="option-head">Mini</span>
                      <span>Budget-Friendly</span>
                    </div>

                    <div className="option-link">
                      <Link>Select</Link>
                    </div>
                  </div>

                  <div className="option-content flex">
                    <img src={require("../assets/car.png")}
                      alt="SwiftRide hero visual"
                      className="option-img"></img>

                    <div className="option-txt flex">
                      <span className="option-head">Sedan</span>
                      <span>Comfortable Travel  </span>
                    </div>

                    <div className="option-link">
                      <Link>Select</Link>
                    </div>
                  </div>
                </div>
              </div>

              <div className="r-link flex">
                <Link to={'/'} >Search</Link>
              </div>
            </div>

            <div className="ride-map">
              <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d14875.640024138991!2d72.83973144999999!3d21.235416949999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1796993806666!5m2!1sen!2sin" width="600" height="450" allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="ride-maps"></iframe>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}

export default Ride;