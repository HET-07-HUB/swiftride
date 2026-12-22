import { Link } from "react-router-dom";
import "./Delivery.css";
import {
  FaBoxOpen,
  FaFileAlt,
  FaGift,
  FaShoppingBag,
  FaBox,
  FaTruck,
  FaMapMarkerAlt,
  FaClipboardList,
  FaCheckCircle,
} from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

function Delivery() {
  return (
    <>
      <div className="delivery1-page">
        <div className="container">
          <div className="delivery1 flex flex-align flex-between gap-40">
            <div className="delivery1-txt">
              <div className="delivery1-eyebrow flex flex-align gap-10">
                <FaBoxOpen />
                <div>SWIFTRIDE DELIVERY</div>
              </div>

              <h1>
                Send Anything.
                <span> We&apos;ll Deliver It.</span>
              </h1>

              <p>
                Send packages and everyday essentials from one place to another
                with a simple and convenient delivery service.
              </p>

              <div className="delivery1-links flex flex-align gap-15">
                <a href="#process" className="delivery-btn-primary flex flex-align gap-10">
                  <span>How It Works</span>
                  <FaArrowRightLong />
                </a>
                <Link to="/contact" className="delivery-btn-secondary flex flex-align">
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="delivery1-visual flex flex-align">
              <div className="delivery-hero-card flex flex-align">
                <FaBoxOpen className="delivery-hero-icon" />
              </div>
              <div className="delivery-hero-badge flex flex-align gap-10">
                <FaTruck className="delivery-badge-icon" />
                <div>
                  <strong>Easy Delivery</strong>
                  <div>Simple and convenient</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="delivery2-page">
        <div className="container">
          <div className="delivery2-head">
            <div className="delivery-eyebrow">OUR DELIVERY SERVICE</div>
            <h2>
              Delivery Made <span>Simple</span>
            </h2>
            <p>
              SwiftRide Delivery is designed to make sending packages easier.
              Whether you need to send documents, gifts, or small parcels, our
              delivery service aims to provide a convenient way to connect people
              and destinations.
            </p>
          </div>
        </div>
      </div>

      <div className="delivery3-page">
        <div className="container">
          <div className="delivery3-head">
            <div className="delivery-eyebrow">WHAT YOU CAN SEND</div>
            <h2>Deliver Your Everyday Essentials</h2>
            <p>Explore some examples of items suitable for delivery.</p>
          </div>

          <div className="delivery3 flex gap-20">
            <div className="delivery3-card">
              <FaFileAlt className="delivery-card-icon" />
              <h3>Documents</h3>
              <p>Send important papers, office documents, and other eligible paperwork.</p>
            </div>

            <div className="delivery3-card">
              <FaGift className="delivery-card-icon" />
              <h3>Gifts &amp; Parcels</h3>
              <p>Send gifts, personal packages, and suitable small parcels.</p>
            </div>

            <div className="delivery3-card">
              <FaShoppingBag className="delivery-card-icon" />
              <h3>Shopping Items</h3>
              <p>Deliver eligible shopping items and everyday essentials.</p>
            </div>

            <div className="delivery3-card">
              <FaBox className="delivery-card-icon" />
              <h3>Small Packages</h3>
              <p>Send suitable local packages to your chosen destination.</p>
            </div>
          </div>

          <p className="delivery3-note">
            Note: Items must comply with SwiftRide&apos;s delivery restrictions
            and applicable laws. Restricted, hazardous, or prohibited items
            cannot be sent.
          </p>
        </div>
      </div>

      <div className="delivery4-page" id="process">
        <div className="container">
          <div className="delivery4-head">
            <div className="delivery-eyebrow">SIMPLE PROCESS</div>
            <h2>How SwiftRide Delivery Works</h2>
            <p>Sending a package can be simple with these steps.</p>
          </div>

          <div className="delivery4 flex gap-20">
            <div className="delivery4-card">
              <div className="delivery-step-num">01</div>
              <FaMapMarkerAlt className="delivery-card-icon" />
              <h3>Enter Locations</h3>
              <p>
                Add the pickup location and the destination where your package
                needs to be delivered.
              </p>
            </div>

            <div className="delivery4-card">
              <div className="delivery-step-num">02</div>
              <FaClipboardList className="delivery-card-icon" />
              <h3>Provide Package Details</h3>
              <p>
                Enter the required package information and review the available
                delivery details.
              </p>
            </div>

            <div className="delivery4-card">
              <div className="delivery-step-num">03</div>
              <FaTruck className="delivery-card-icon" />
              <h3>Delivery &amp; Collection</h3>
              <p>
                Follow the delivery status and arrange collection at the
                destination.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="delivery5-page">
        <div className="container">
          <div className="delivery5 flex flex-align flex-between gap-40">
            <div className="delivery5-left">
              <div className="delivery-eyebrow">WHY SWIFTRIDE</div>
              <h2>A Convenient Way to Send Your Packages</h2>
              <p>
                We aim to make everyday deliveries easier with a straightforward
                booking experience and clear delivery information.
              </p>

              <div className="delivery5-list flex flex-col gap-15">
                <div className="delivery5-item flex flex-align gap-15">
                  <FaCheckCircle className="delivery-check-icon" />
                  <div>
                    <h3>Simple Booking</h3>
                    <p>Easy to follow delivery booking process.</p>
                  </div>
                </div>

                <div className="delivery5-item flex flex-align gap-15">
                  <FaCheckCircle className="delivery-check-icon" />
                  <div>
                    <h3>Convenient Locations</h3>
                    <p>Choose your preferred pickup and drop-off points.</p>
                  </div>
                </div>

                <div className="delivery5-item flex flex-align gap-15">
                  <FaCheckCircle className="delivery-check-icon" />
                  <div>
                    <h3>Clear Delivery Details</h3>
                    <p>Review important information about your delivery.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="delivery5-right flex flex-align">
              <div className="delivery-truck-card flex flex-col flex-align gap-15">
                <FaTruck className="delivery-truck-icon" />
                <div>SwiftRide Delivery</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="delivery6-page">
        <div className="container">
          <div className="delivery6-head">
            <div className="delivery-eyebrow">HAVE QUESTIONS?</div>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="delivery6 flex flex-col gap-15">
            <div className="delivery-faq">
              <h3>What items can I send through SwiftRide?</h3>
              <p>
                You can send eligible documents, gifts, small parcels, and
                everyday items that meet our delivery guidelines.
              </p>
            </div>

            <div className="delivery-faq">
              <h3>Can I track my delivery?</h3>
              <p>
                Delivery tracking availability will depend on the features
                supported by your booking.
              </p>
            </div>

            <div className="delivery-faq">
              <h3>Can I cancel a delivery booking?</h3>
              <p>
                Cancellation may be available depending on the booking status
                and applicable cancellation policy.
              </p>
            </div>

            <div className="delivery-faq">
              <h3>What items are not allowed?</h3>
              <p>
                Hazardous, illegal, restricted, or prohibited items cannot be
                sent through the delivery service.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="delivery7-page">
        <div className="container">
          <div className="delivery7">
            <h2>Have Something to Send?</h2>
            <p>Make everyday deliveries more convenient with SwiftRide.</p>
            <Link to="/contact" className="delivery-cta-btn flex flex-align gap-10">
              <span>Get in Touch</span>
              <FaArrowRightLong />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Delivery;