import { Link } from "react-router-dom";
import "./Airport.css";

import {
  FaPlane,
  FaMapMarkerAlt,
  FaCar,
  FaSuitcase,
  FaRoute,
  FaCheckCircle,
  FaHeadset,
  FaPlus,
} from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";

function Airport() {
  return (
    <>
      {/* Hero Section */}
      <div className="airport1-page">
        <div className="container">
          <div className="airport1 flex flex-align flex-between gap-40">
            <div className="airport1-txt">
              <div className="airport1-eyebrow flex flex-align gap-10">
                <FaPlane />
                <span>SWIFTRIDE AIRPORT TRANSFERS</span>
              </div>

              <h1>
                Your Airport Journey.
                <span> Made Easier.</span>
              </h1>

              <p>
                Planning a trip to or from the airport? SwiftRide aims to make
                airport travel more convenient with simple ride options and
                clear journey details.
              </p>

              <div className="airport1-links flex flex-align gap-15">
                <a
                  href="#airport-process"
                  className="airport-btn-primary flex flex-align gap-10"
                >
                  <span>How It Works</span>
                  <FaArrowRightLong />
                </a>

                <Link to="/contact" className="airport-btn-secondary">
                  Contact Us
                </Link>
              </div>

              <div className="airport-coming">
                <span>Coming Soon</span>
                <p>Airport transfer services are currently being planned.</p>
              </div>
            </div>

            <div className="airport1-visual flex flex-align">
              <div className="airport-plane-card flex flex-align">
                <FaPlane className="airport-plane-icon" />
              </div>

              <div className="airport-visual-badge flex flex-align gap-10">
                <FaSuitcase className="airport-badge-icon" />
                <div>
                  <strong>Airport Travel</strong>
                  <span>Plan your journey with SwiftRide</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="airport2-page">
        <div className="container">
          <div className="airport2-head">
            <div className="airport-eyebrow">AIRPORT TRAVEL</div>

            <h2>
              Start Your Journey <span>With Comfort</span>
            </h2>

            <p>
              Whether you are travelling for business, visiting family, or
              planning a holiday, getting to the airport is an important part of
              your journey. SwiftRide is planning an airport travel option
              designed around convenient pickup and drop-off arrangements.
            </p>
          </div>
        </div>
      </div>

      {/* Airport Services */}
      <div className="airport3-page">
        <div className="container">
          <div className="airport3-head">
            <div className="airport-eyebrow">OUR AIRPORT SERVICES</div>
            <h2>Travel To and From the Airport</h2>
            <p>Explore the airport travel options planned for SwiftRide.</p>
          </div>

          <div className="airport3 flex gap-20">
            <div className="airport3-card">
              <FaPlane className="airport-card-icon" />
              <h3>Airport Drop-Off</h3>
              <p>
                Plan a convenient journey from your pickup location to the
                airport terminal.
              </p>
            </div>

            <div className="airport3-card">
              <FaMapMarkerAlt className="airport-card-icon" />
              <h3>Airport Pickup</h3>
              <p>
                Plan your return journey from the airport to your preferred
                destination.
              </p>
            </div>

            <div className="airport3-card">
              <FaSuitcase className="airport-card-icon" />
              <h3>Travel With Luggage</h3>
              <p>
                Consider your luggage requirements when choosing a suitable
                vehicle for your journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ride Options */}
      <div className="airport4-page">
        <div className="container">
          <div className="airport4-head">
            <div className="airport-eyebrow">RIDE OPTIONS</div>
            <h2>Choose a Ride That Suits Your Journey</h2>
            <p>
              SwiftRide offers different ride categories for everyday city
              travel. Airport availability and luggage suitability will be
              confirmed when this service is introduced.
            </p>
          </div>

          <div className="airport4 flex gap-20">
            <div className="airport4-card">
              <FaCar className="airport-card-icon" />
              <h3>Mini</h3>
              <p>A practical ride category for everyday city journeys.</p>
            </div>

            <div className="airport4-card">
              <FaCar className="airport-card-icon" />
              <h3>Sedan</h3>
              <p>
                A car option for passengers looking for a comfortable city ride.
              </p>
            </div>

            <div className="airport4-card">
              <FaCar className="airport-card-icon" />
              <h3>Auto</h3>
              <p>
                An option available within SwiftRide's everyday city travel
                categories.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="airport5-page" id="airport-process">
        <div className="container">
          <div className="airport5-head">
            <div className="airport-eyebrow">SIMPLE PROCESS</div>
            <h2>How Airport Travel Will Work</h2>
            <p>A simple overview of the planned airport journey process.</p>
          </div>

          <div className="airport5 flex gap-20">
            <div className="airport5-card">
              <div className="airport-step">01</div>
              <FaMapMarkerAlt className="airport-card-icon" />
              <h3>Enter Your Location</h3>
              <p>
                Add your pickup location and the airport or destination you want
                to travel to.
              </p>
            </div>

            <div className="airport5-card">
              <div className="airport-step">02</div>
              <FaCar className="airport-card-icon" />
              <h3>Choose Your Ride</h3>
              <p>
                Review the available vehicle categories and choose a suitable
                ride for your journey.
              </p>
            </div>

            <div className="airport5-card">
              <div className="airport-step">03</div>
              <FaCheckCircle className="airport-card-icon" />
              <h3>Review Your Journey</h3>
              <p>
                Check your journey details and booking information before
                confirming your ride.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benefits */}
      <div className="airport6-page">
        <div className="container">
          <div className="airport6 flex flex-align flex-between gap-40">
            <div className="airport6-left">
              <div className="airport-eyebrow">WHY SWIFTRIDE</div>

              <h2>Make Your Airport Journey Simpler</h2>

              <p>
                We aim to make airport travel easier to plan with convenient
                ride categories and clear journey information.
              </p>

              <div className="airport-benefits flex flex-col gap-20">
                <div className="airport-benefit flex flex-align gap-15">
                  <FaCheckCircle />
                  <div>
                    <h3>Convenient Travel Planning</h3>
                    <p>Plan your pickup and destination in advance.</p>
                  </div>
                </div>

                <div className="airport-benefit flex flex-align gap-15">
                  <FaCheckCircle />
                  <div>
                    <h3>Multiple Ride Categories</h3>
                    <p>Explore SwiftRide's everyday ride options.</p>
                  </div>
                </div>

                <div className="airport-benefit flex flex-align gap-15">
                  <FaCheckCircle />
                  <div>
                    <h3>Clear Journey Details</h3>
                    <p>Review important trip information before travelling.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="airport6-right flex flex-align">
              <div className="airport-info-card flex flex-col flex-align gap-15">
                <FaRoute className="airport-info-icon" />
                <h3>Plan Your Journey</h3>
                <p>Pickup to destination, made simple.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="airport7-page">
        <div className="container">
          <div className="airport7-head">
            <div className="airport-eyebrow">HAVE QUESTIONS?</div>
            <h2>Frequently Asked Questions</h2>
          </div>

          <div className="airport7 flex flex-col gap-15">
            <div className="airport-faq">
              <div className="airport-q flex flex-align flex-between gap-15">
                <span>Does SwiftRide currently provide airport transfers?</span>
                <FaPlus className="airport-q-icon" />
              </div>

              <div className="airport-a">
                Airport transfer services are currently being planned.
                Availability will be announced when the service is introduced.
              </div>
            </div>

            <div className="airport-faq">
              <div className="airport-q flex flex-align flex-between gap-15">
                <span>Can I plan an airport pickup?</span>
                <FaPlus className="airport-q-icon" />
              </div>

              <div className="airport-a">
                Airport pickup is one of the planned travel options. Details
                will be shared when the service becomes available.
              </div>
            </div>

            <div className="airport-faq">
              <div className="airport-q flex flex-align flex-between gap-15">
                <span>Which vehicles will be available?</span>
                <FaPlus className="airport-q-icon" />
              </div>

              <div className="airport-a">
                SwiftRide currently presents Bike, Auto, Mini and Sedan as
                everyday city ride categories. Airport vehicle availability has
                not yet been confirmed.
              </div>
            </div>

            <div className="airport-faq">
              <div className="airport-q flex flex-align flex-between gap-15">
                <span>How can I get more information?</span>
                <FaPlus className="airport-q-icon" />
              </div>

              <div className="airport-a">
                You can visit the Contact Us page to find information about
                SwiftRide and its services.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="airport8-page">
        <div className="container">
          <div className="airport8">
            <FaHeadset className="airport-cta-icon" />

            <h2>Have Questions About Airport Travel?</h2>

            <p>
              Get in touch with the SwiftRide team for more information about
              our services.
            </p>

            <Link
              to="/contact"
              className="airport-cta-btn flex flex-align gap-10"
            >
              <span>Contact Us</span>
              <FaArrowRightLong />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Airport;