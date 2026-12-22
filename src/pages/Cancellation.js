import { FaShieldAlt , FaFileAlt } from "react-icons/fa";
import "./Cancellation.css";

function Cancellation() {
  return (
    <>
      <div className="cancel1-page">
        <div className="container">
          <div className="cancel1 flex flex-align">
            <div className="cancel1-eyebrow flex flex-align gap-20">
              <FaShieldAlt  />
              <div>LEGAL &amp; SUPPORT</div>
            </div>

            <div className="cancel1-txt">
              <h1>
                Cancellation <span>Policy</span>
              </h1>
              <p>
                Learn how ride cancellations work, when cancellation charges may
                apply, and how refunds are handled at SwiftRide.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="cancel2-page">
        <div className="container">
          <div className="cancel2">
            <div className="cancel-wrapper">
              <div className="cancel-content">
                <div className="agreement-label flex flex-align gap-10">
                  <FaFileAlt />
                  <div>CANCELLATION &amp; REFUNDS</div>
                </div>

                <h2>Understanding Our Cancellation Policy</h2>

                <p className="intro-text">
                  At SwiftRide, we understand that plans can change. This
                  cancellation policy explains the conditions under which you can
                  cancel a ride, applicable cancellation charges, and the refund
                  process. We aim to keep the process clear and fair for both
                  passengers and drivers.
                </p>

                <div className="terms-section">
                  <h3>01. Cancelling a Ride</h3>
                  <p>
                    Passengers can cancel a ride through the SwiftRide
                    application. The cancellation process may depend on the
                    current booking status and whether a driver has already
                    accepted the ride.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>02. Free Cancellation</h3>
                  <p>
                    Eligible bookings may be cancelled without a cancellation fee
                    within the free cancellation period. The applicable time
                    limit and conditions will be displayed in the application.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>03. Cancellation Charges</h3>
                  <p>
                    A cancellation fee may apply if a ride is cancelled after the
                    driver has accepted the booking or has started travelling
                    towards the pickup location. Any applicable fee will be shown
                    in the app.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>04. Driver Cancellation</h3>
                  <p>
                    A driver may cancel a booking due to unexpected
                    circumstances, vehicle issues, or other valid reasons. If
                    your driver cancels, you may request another ride through
                    SwiftRide.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>05. Passenger No-Show</h3>
                  <p>
                    If a passenger does not arrive at the pickup location within
                    the applicable waiting period, the driver may cancel the
                    booking. A waiting or cancellation fee may apply where it
                    has been communicated in the app.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>06. Refund Policy</h3>
                  <p>
                    If you believe that a cancellation charge has been applied
                    incorrectly, you can contact our support team for a review.
                    Approved refunds will be processed through the applicable
                    payment method.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>07. How to Cancel Your Ride</h3>
                  <p>
                    To cancel a booking, open the SwiftRide application, go to
                    your active ride details, select the &ldquo;Cancel
                    Ride&rdquo; option, choose a reason if requested, review any
                    applicable charges, and confirm.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>08. Unexpected Situations</h3>
                  <p>
                    A ride may need to be cancelled due to severe weather, road
                    closures, vehicle problems, or emergencies. Such situations
                    will be reviewed according to the circumstances and
                    applicable SwiftRide policies.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>09. Changes to This Policy</h3>
                  <p>
                    SwiftRide may update this Cancellation Policy from time to
                    time. Any changes will be published on this page along with
                    an updated revision date.
                  </p>
                </div>

                <div className="terms-section">
                  <h3>10. Contact Us</h3>
                  <p>
                    If you have questions about a cancellation, refund, or
                    cancellation charge, please contact our support team at
                    support@swiftride.com.
                  </p>
                </div>

                <p className="cancel-updated">Last updated: December 2026</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cancellation;