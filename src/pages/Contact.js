import { Link } from "react-router-dom";
import "./Contact.css";
import {
  FaHeadset,
  FaCar,
  FaCreditCard,
  FaUser,
  FaShieldAlt,
  FaBan,
  FaInfoCircle,
  FaEnvelope,
  FaClock,
  FaChevronDown,
} from "react-icons/fa";
import { FaArrowRightLong, FaLocationDot } from "react-icons/fa6";

function Contact() {
  return (
    <>
      <div className="contact1-page">
        <div className="container">
          <div className="contact1">
            <div className="contact1-eyebrow flex flex-align gap-20">
              <FaHeadset />
              <div>SWIFTRIDE SUPPORT</div>
            </div>

            <div className="contact1-txt flex">
              <h1>
                How Can We <span>Help You?</span>
              </h1>
              <p>
                Need assistance with your ride or account? Find answers to common
                questions or get in touch with our support team.
              </p>

              <div className="contact-search flex flex-align">
                <input
                  type="text"
                  placeholder="Search for help, topics or questions..."
                />
                <button type="button">Search</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact2-page">
        <div className="container">
          <div className="contact2-head">
            <div className="contact-eyebrow">HELP &amp; SUPPORT</div>
            <h2>What Do You Need Help With?</h2>
            <p>
              Choose a category to find information and support related to your
              SwiftRide experience.
            </p>
          </div>

          <div className="contact2 flex">
            <div className="contact2-card">
              <FaCar className="contact-card-icon" />
              <h3>Ride &amp; Booking</h3>
              <p>
                Get help with booking rides, pickup locations, trip details and
                ride status.
              </p>
              <Link to="/ride" className="contact-card-link flex flex-align gap-10">
                <span>Explore Topics</span>
                <FaArrowRightLong />
              </Link>
            </div>

            <div className="contact2-card">
              <FaCreditCard className="contact-card-icon" />
              <h3>Payments &amp; Refunds</h3>
              <p>
                Find answers about ride fares, payment methods, transactions and
                refunds.
              </p>
              <Link to="/terms" className="contact-card-link flex flex-align gap-10">
                <span>Explore Topics</span>
                <FaArrowRightLong />
              </Link>
            </div>

            <div className="contact2-card">
              <FaUser className="contact-card-icon" />
              <h3>Account &amp; Profile</h3>
              <p>
                Manage your account, update personal details and resolve
                login-related issues.
              </p>
              <Link to="/privacy" className="contact-card-link flex flex-align gap-10">
                <span>Explore Topics</span>
                <FaArrowRightLong />
              </Link>
            </div>

            <div className="contact2-card">
              <FaShieldAlt className="contact-card-icon" />
              <h3>Safety &amp; Security</h3>
              <p>
                Learn about safety practices, account security and reporting
                concerns.
              </p>
              <Link to="/safety" className="contact-card-link flex flex-align gap-10">
                <span>Explore Topics</span>
                <FaArrowRightLong />
              </Link>
            </div>

            <div className="contact2-card">
              <FaBan className="contact-card-icon" />
              <h3>Cancellations</h3>
              <p>
                Understand ride cancellation, applicable charges and
                refund-related information.
              </p>
              <Link to="/cancellation" className="contact-card-link flex flex-align gap-10">
                <span>Explore Topics</span>
                <FaArrowRightLong />
              </Link>
            </div>

            <div className="contact2-card">
              <FaInfoCircle className="contact-card-icon" />
              <h3>General Support</h3>
              <p>
                Get assistance with other questions about SwiftRide and its
                services.
              </p>
              <a href="#contact-form" className="contact-card-link flex flex-align gap-10">
                <span>Contact Support</span>
                <FaArrowRightLong />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="contact3-page">
        <div className="container">
          <div className="contact3-head">
            <div className="contact-eyebrow">COMMON QUESTIONS</div>
            <h2>Frequently Asked Questions</h2>
            <p>
              Find quick answers to some of the most common questions about using
              SwiftRide.
            </p>
          </div>

          <div className="contact3">
            <div className="contact-faq">
              <div className="contact-q flex flex-align flex-between">
                <span>How can I book a ride on SwiftRide?</span>
                <FaChevronDown className="contact-q-icon" />
              </div>
              <div className="contact-a">
                Open the SwiftRide platform, enter your pickup and destination
                locations, select an available ride option and follow the booking
                instructions.
              </div>
            </div>

            <div className="contact-faq">
              <div className="contact-q flex flex-align flex-between">
                <span>How can I cancel my ride?</span>
                <FaChevronDown className="contact-q-icon" />
              </div>
              <div className="contact-a">
                You can cancel a ride through the booking interface, subject to
                the applicable cancellation conditions and charges.
              </div>
            </div>

            <div className="contact-faq">
              <div className="contact-q flex flex-align flex-between">
                <span>What payment methods are available?</span>
                <FaChevronDown className="contact-q-icon" />
              </div>
              <div className="contact-a">
                Available payment methods will be displayed during the booking or
                payment process. Supported options may vary depending on the
                service.
              </div>
            </div>

            <div className="contact-faq">
              <div className="contact-q flex flex-align flex-between">
                <span>What should I do if my driver does not arrive?</span>
                <FaChevronDown className="contact-q-icon" />
              </div>
              <div className="contact-a">
                Check your booking status and driver details. If you still need
                assistance, contact the SwiftRide support team with your booking
                information.
              </div>
            </div>

            <div className="contact-faq">
              <div className="contact-q flex flex-align flex-between">
                <span>How can I update my account details?</span>
                <FaChevronDown className="contact-q-icon" />
              </div>
              <div className="contact-a">
                Log in to your SwiftRide account and visit your profile section
                to update the available personal information.
              </div>
            </div>

            <div className="contact-faq">
              <div className="contact-q flex flex-align flex-between">
                <span>How can I report a problem with my ride?</span>
                <FaChevronDown className="contact-q-icon" />
              </div>
              <div className="contact-a">
                Contact our support team and provide your booking details along
                with a description of the issue so it can be reviewed.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact4-page">
        <div className="container">
          <div className="contact4-head">
            <div className="contact-eyebrow">GET IN TOUCH</div>
            <h2>Still Need Help?</h2>
            <p>
              Our support team is here to help you with your questions and
              concerns.
            </p>
          </div>

          <div className="contact4 flex">
            <div className="contact4-card">
              <FaEnvelope className="contact-card-icon" />
              <h3>Email Support</h3>
              <p>
                Send us an email for questions, feedback or assistance.
              </p>
              <a href="mailto:support@swiftride.com" className="contact-card-link">
                support@swiftride.com
              </a>
            </div>

            <div className="contact4-card">
              <FaHeadset className="contact-card-icon" />
              <h3>Customer Support</h3>
              <p>
                Reach out to our support team for help with your SwiftRide
                experience.
              </p>
              <a href="#contact-form" className="contact-card-link">
                Send an Enquiry
              </a>
            </div>

            <div className="contact4-card">
              <FaClock className="contact-card-icon" />
              <h3>Support Hours</h3>
              <p>
                Check our customer support availability and response timings.
              </p>
              <a href="#contact-form" className="contact-card-link">
                Contact us by email
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="contact5-page" id="contact-form">
        <div className="container">
          <div className="contact5 flex">
            <div className="contact5-left">
              <div className="contact-eyebrow">CONTACT SWIFTRIDE</div>
              <h2>
                Let&apos;s Get Your <span>Problem Solved.</span>
              </h2>
              <p>
                Have a question or facing an issue? Fill out the form and share
                the details with our support team.
              </p>

              <div className="contact5-info flex flex-align gap-20">
                <FaEnvelope className="contact5-icon" />
                <div>
                  <h4>Email Address</h4>
                  <p>support@swiftride.com</p>
                </div>
              </div>

              <div className="contact5-info flex flex-align gap-20">
                <FaLocationDot className="contact5-icon" />
                <div>
                  <h4>Location</h4>
                  <p>India</p>
                </div>
              </div>
            </div>

            <div className="contact5-right">
              <form className="contact-form">
                <h3>Send Us a Message</h3>

                <div className="contact-field">
                  <label>Your Name</label>
                  <input type="text" placeholder="Enter your full name" />
                </div>

                <div className="contact-field">
                  <label>Email Address</label>
                  <input type="email" placeholder="Enter your email address" />
                </div>

                <div className="contact-field">
                  <label>Subject</label>
                  <select defaultValue="">
                    <option value="" disabled>
                      Select a topic
                    </option>
                    <option value="ride">Ride &amp; Booking</option>
                    <option value="payment">Payments &amp; Refunds</option>
                    <option value="account">Account &amp; Profile</option>
                    <option value="safety">Safety &amp; Security</option>
                  </select>
                </div>

                <div className="contact-field">
                  <label>Message</label>
                  <textarea
                    rows="4"
                    placeholder="Describe your question or issue..."
                  />
                </div>

                <button type="submit" className="contact-submit flex flex-align gap-10">
                  <span>Submit Message</span>
                  <FaArrowRightLong />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Contact;