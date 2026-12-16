import { Link } from "react-router-dom";
import "./Safety.css";
import { FaArrowRightLong } from "react-icons/fa6";
import { IoIosRadio } from "react-icons/io";
import { FaUserCheck, FaLocationDot, FaShieldHalved } from "react-icons/fa6";
import { MdSupportAgent } from "react-icons/md";

function Safety() {
  return (
    <>
      <div className="safety-page">
        <div className="container">
          <div className="safety1 flex">
            <div className="safety1-txt">
              <div className="safety1-eyebrow">SAFETY &amp; COMMUNITY</div>
              <h1>Your safety drives us on every city trip.</h1>
              <p>
                SwiftRide combines driver verification, live trip visibility,
                and round-the-clock support to make everyday travel dependable
                for riders and driver partners.
              </p>
              <div className="safety1-links flex gap-20">
                <Link
                  to="/ride"
                  className="safety1-link1 flex flex-align gap-10"
                >
                  <span>Book a Ride</span>
                  <FaArrowRightLong className="safety-arrow" />
                </Link>
                <Link
                  to="/drive"
                  className="safety1-link2 flex flex-align gap-10"
                >
                  <span>Drive with SwiftRide</span>
                  <FaArrowRightLong className="safety-arrow" />
                </Link>
              </div>
            </div>

            <div className="safety1-active">
              <div className="pill flex gap-10 flex-align">
                <IoIosRadio className="pill-icon" />
                <div>Live Trip Sharing • SOS Support</div>
              </div>
              <h2>Active Trip Protection</h2>
              <p className="active-sub">
                Built-in safeguards across every stage of a SwiftRide journey.
              </p>
              <div className="active-list">
                <div>1. Verified partner profiles &amp; trip logs</div>
                <div>2. Live location sharing with trusted contacts</div>
                <div>3. Dedicated 24/7 emergency &amp; trip help</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="safety2">
        <div className="container">
          <div className="safety2-head">
            <h2>Core safety features</h2>
            <p>Practical protections designed around real daily commuting.</p>
          </div>

          <div className="safety2-cards flex">
            <div className="safety2-card">
              <FaUserCheck className="safety2-icon" />
              <h3>Driver Verification</h3>
              <p>
                Document checks, license validation, and onboarding screening
                before any driver partner goes online.
              </p>
            </div>

            <div className="safety2-card">
              <FaLocationDot className="safety2-icon" />
              <h3>Real-Time Trip Tracking</h3>
              <p>
                Live route visibility from pickup to drop-off so riders and
                support teams stay informed throughout the trip.
              </p>
            </div>

            <div className="safety2-card">
              <FaShieldHalved className="safety2-icon" />
              <h3>24/7 SOS Support</h3>
              <p>
                Quick access to emergency assistance and active-trip support
                whenever help is needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="safety3">
        <div className="container">
          <div className="safety3-head">
            <h2>Shared community standards</h2>
            <p>Clear habits that keep every ride smooth and respectful.</p>
          </div>

          <div className="safety3-grid flex flex-between">
            <div className="safety3-col">
              <h3>For Riders</h3>
              <ul className="safety3-list">
                <li>
                  Match the vehicle number, model, and driver details before
                  boarding.
                </li>
                <li>
                  Share live trip status with a trusted contact on longer or
                  late rides.
                </li>
                <li>
                  Wear seatbelts or helmets and report route or service concerns
                  in-app.
                </li>
              </ul>
            </div>

            <div className="safety3-col">
              <h3>For Driver Partners</h3>
              <ul className="safety3-list">
                <li>
                  Keep vehicle documents, lighting, and brakes in clean working
                  order.
                </li>
                <li>
                  Follow posted speed limits and traffic rules across city
                  corridors.
                </li>
                <li>
                  Confirm pickup and drop-off points calmly and use support for
                  disputes.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="safety4">
        <div className="container">
          <div className="safety4-content flex flex-align flex-between">
            <div className="safety4-block flex flex-align gap-20">
              <MdSupportAgent className="safety4-icon" />
              <div className="safety4-txt">
                <h2>24/7 Safety & Support Desk</h2>
                <p>SwiftRide Mobility Private Limited • 304-305, Prime Business Hub, Near Katargam Circle, Surat - 395004</p>
              </div>
            </div>

            <div className="safety4-block1">
              <div>Helpline: +91 261-450-8800</div>
              <div>Email: support@swiftride.com</div>
              <Link to="/about" className="flex flex-align sp gap-10"><span>Company info & office address</span><FaArrowRightLong /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Safety;
