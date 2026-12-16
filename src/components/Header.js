import { Link } from "react-router-dom";
import "./Header.css";
import { RxHamburgerMenu } from "react-icons/rx";
import { FaChevronRight } from "react-icons/fa";

function Header() {
  return (
    <>
      <header>
        <div className="container">
          <div className="header flex">
            <Link to={"/"} style={{ paddingRight: "40px" }}>
              <h1>SwiftRide</h1>
            </Link>

            <RxHamburgerMenu
              className="ham-menu"
              style={{ fontSize: "20px" }}
            />

            <div className="menu-ham flex">
              <div className="menu flex">
                <Link
                  to={"/"}
                  className="menu-link flex flex-between flex-align"
                >
                  <span>Home</span>
                  <FaChevronRight className="menu-arrow" />
                </Link>
                <Link
                  to={"ride"}
                  className="menu-link flex flex-between flex-align"
                >
                  <span>Rides</span>
                  <FaChevronRight className="menu-arrow" />
                </Link>
                <Link
                  to={"drive"}
                  className="menu-link flex flex-between flex-align"
                >
                  <span>Drive</span>
                  <FaChevronRight className="menu-arrow" />
                </Link>
                <Link
                  to={"safety"}
                  className="menu-link flex flex-between flex-align"
                >
                  <span>Safety</span>
                  <FaChevronRight className="menu-arrow" />
                </Link>
                <Link
                  to={"about"}
                  className="menu-link flex flex-between flex-align"
                >
                  <span>About</span>
                  <FaChevronRight className="menu-arrow" />
                </Link>
              </div>

              <div className="auth-btns flex">
                <Link to={"login"} className="login-btn">
                  Login
                </Link>
                <Link to={"signup"} className="signup-btn">
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
