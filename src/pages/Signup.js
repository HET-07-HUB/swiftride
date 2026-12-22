import { Link } from "react-router-dom";
import "./Signup.css";
import {
  FaCar,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

function Signup() {
  return (
    <>
      <div className="signup1-page">
        <div className="container">
          <div className="signup1 flex">
            <div className="signup1-left">
              <div className="signup-eyebrow flex flex-align gap-10">
                <FaCar />
                <span>JOIN SWIFTRIDE</span>
              </div>

              <h1>
                Create Your <span>SwiftRide</span> Account.
              </h1>

              <p>
                Sign up in minutes to book affordable city rides, send packages,
                and enjoy a safer everyday travel experience.
              </p>

              <div className="signup-points flex flex-col gap-15">
                <div className="signup-point flex flex-align gap-10">
                  <FaCheckCircle className="signup-point-icon" />
                  <span>Upfront and transparent ride fares</span>
                </div>

                <div className="signup-point flex flex-align gap-10">
                  <FaCheckCircle className="signup-point-icon" />
                  <span>Verified drivers &amp; live trip sharing</span>
                </div>

                <div className="signup-point flex flex-align gap-10">
                  <FaCheckCircle className="signup-point-icon" />
                  <span>Bike, Auto, Mini &amp; Sedan options</span>
                </div>
              </div>
            </div>

            <div className="signup1-right">
              <form className="signup-form">
                <h2>Sign Up</h2>
                <p className="signup-form-sub">
                  Fill in your details to get started.
                </p>

                <div className="signup-field">
                  <label>Full Name</label>
                  <div className="signup-input-box flex flex-align gap-10">
                    <FaUser className="signup-input-icon" />
                    <input
                      type="text"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div className="signup-field">
                  <label>Email Address</label>
                  <div className="signup-input-box flex flex-align gap-10">
                    <FaEnvelope className="signup-input-icon" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                </div>

                <div className="signup-field">
                  <label>Phone Number</label>
                  <div className="signup-input-box flex flex-align gap-10">
                    <FaPhone className="signup-input-icon" />
                    <input
                      type="tel"
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                </div>

                <div className="signup-field">
                  <label>Password</label>
                  <div className="signup-input-box flex flex-align gap-10">
                    <FaLock className="signup-input-icon" />
                    <input
                      type="password"
                      placeholder="Create a password"
                      required
                    />
                  </div>
                </div>

                <div className="signup-field">
                  <label>Confirm Password</label>
                  <div className="signup-input-box flex flex-align gap-10">
                    <FaLock className="signup-input-icon" />
                    <input
                      type="password"
                      placeholder="Re-enter your password"
                      required
                    />
                  </div>
                </div>

                <label className="signup-terms flex flex-align gap-10">
                  <input type="checkbox" required />
                  <span>
                    I agree to the <Link to="/terms">Terms &amp; Conditions</Link>{" "}
                    and <Link to="/privacy">Privacy Policy</Link>.
                  </span>
                </label>

                <button
                  type="submit"
                  className="signup-submit flex flex-align gap-10"
                >
                  <span>Create Account</span>
                  <FaArrowRightLong />
                </button>

                <p className="signup-switch">
                  Already have an account? <Link to="/login">Log In</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Signup;