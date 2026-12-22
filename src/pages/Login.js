import { Link } from "react-router-dom";
import "./Login.css";
import {
  FaCar,
  FaEnvelope,
  FaLock,
  FaCheckCircle,
} from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

function Login() {
  return (
    <>
      <div className="login1-page">
        <div className="container">
          <div className="login1 flex">
            <div className="login1-left">
              <div className="login-eyebrow flex flex-align gap-10">
                <FaCar />
                <span>SWIFTRIDE ACCOUNT</span>
              </div>

              <h1>
                Welcome Back to <span>SwiftRide.</span>
              </h1>

              <p>
                Log in to book rides faster, view your trip history, and manage
                your account details from one place.
              </p>

              <div className="login-points flex flex-col gap-15">
                <div className="login-point flex flex-align gap-10">
                  <FaCheckCircle className="login-point-icon" />
                  <span>Quick ride booking &amp; saved locations</span>
                </div>

                <div className="login-point flex flex-align gap-10">
                  <FaCheckCircle className="login-point-icon" />
                  <span>Live trip tracking &amp; safety tools</span>
                </div>

                <div className="login-point flex flex-align gap-10">
                  <FaCheckCircle className="login-point-icon" />
                  <span>24/7 customer support access</span>
                </div>
              </div>
            </div>

            <div className="login1-right">
              <form className="login-form">
                <h2>Log In</h2>
                <p className="login-form-sub">
                  Enter your email and password to continue.
                </p>

                <div className="login-field">
                  <label>Email Address</label>
                  <div className="login-input-box flex flex-align gap-10">
                    <FaEnvelope className="login-input-icon" />
                    <input
                      type="email"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>
                </div>

                <div className="login-field">
                  <label>Password</label>
                  <div className="login-input-box flex flex-align gap-10">
                    <FaLock className="login-input-icon" />
                    <input
                      type="password"
                      placeholder="Enter your password"
                      required
                    />
                  </div>
                </div>

                <div className="login-options flex flex-align flex-between">
                  <label className="login-remember flex flex-align gap-10">
                    <input type="checkbox" />
                    <span>Remember me</span>
                  </label>
                  <Link to="/contact" className="login-forgot">
                    Forgot Password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="login-submit flex flex-align gap-10"
                >
                  <span>Log In</span>
                  <FaArrowRightLong />
                </button>

                <p className="login-switch">
                  Don&apos;t have an account?{" "}
                  <Link to="/signup">Sign Up</Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;