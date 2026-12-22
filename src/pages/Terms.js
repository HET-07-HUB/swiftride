import { Link } from "react-router-dom";
import "./Terms.css";
import { GoLaw } from "react-icons/go";
import { FaFileAlt } from "react-icons/fa";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";

function Terms() {
    return (
        <>
            <div className="terms1-page">
                <div className="container">
                    <div className="terms1 flex">
                        <div className="terms1-eyebrow flex flex-align gap-20">
                            <GoLaw />
                            <div>LEGAL & SUPPORT</div>
                        </div>

                        <div className="terms1-txt">
                            <h1>Terms & <span>Conditions</span></h1>
                            <p>Understand the terms, rules and responsibilities that apply when using SwiftRide.</p>
                        </div>
                    </div>
                </div>

            </div>

            <div className="terms2-page">
                <div className="container">
                    <div className="terms2 flex">
                        <aside className="sidebar flex">
                            <h3>Table of Contents</h3>
                            <a href="#introduction" className="nav-link">01. Introduction</a>
                            <a href="#accept" className="nav-link">02. Acceptance of Terms</a>
                            <a href="#our" className="nav-link">03. Our Services</a>
                            <a href="#user" className="nav-link">04. User Account</a>
                            <a href="#ride" className="nav-link">05. Ride Booking</a>
                            <a href="#pricing" className="nav-link">06. Pricing & Payments</a>
                            <a href="#cancel" className="nav-link">07. Cancellation & Refunds</a>
                            <a href="#response" className="nav-link">08. User Responsibilities</a>
                            <a href="#driver" className="nav-link">09. Driver Responsibilities</a>
                            <a href="#privacy" className="nav-link">10. Privacy Policy</a>
                            <a href="#safety" className="nav-link">11. Safety Guidelines</a>
                            <a href="#limit" className="nav-link">12. Limitation of Liability</a>
                            <a href="#change" className="nav-link">13. Changes to Terms</a>
                            <a href="#contact" className="nav-link">14. Contact Us</a>
                        </aside>

                        <div className="terms-content">
                            <div className="terms-intro">
                                <div className="terms-eyebrow flex flex-align gap-10" >
                                    <FaFileAlt />
                                    <div>USER AGREEMENT</div>
                                </div>

                                <h2>Welcome to SwiftRide</h2>
                                <p>These Terms & Conditions explain the rules and conditions for accessing and using the SwiftRide website and available transportation services. Please read them carefully before using our platform.

                                </p>
                            </div>

                            <div className="intro" id="introduction">

                                <h3>01. Introduction</h3>
                                <p>Welcome to SwiftRide. These Terms & Conditions govern your access to and use of the SwiftRide website, application and available transportation services.</p>
                                <p>In these Terms, "SwiftRide", "we", "our" and "us" refer to the SwiftRide business operating the platform. "You" or "User" refers to anyone accessing or using our services.</p>
                            </div>

                            <div className="intro " id="accept">

                                <h3>02. Acceptance of Terms</h3>
                                <p>By accessing or using the SwiftRide platform, you acknowledge that you have read and understood these Terms and agree to follow them.</p>
                                <p>If you do not agree with these Terms, please discontinue using the platform.</p>
                            </div>

                            <div className="intro" id="our">

                                <h3>03. Our Services</h3>
                                <p>SwiftRide provides an online platform through which users can explore and request available transportation services.</p>
                                <p>Service availability may depend on location, driver availability and the services currently offered by SwiftRide.</p>
                            </div>

                            <div className="intro" id="user">

                                <h3>04. User Account</h3>
                                <p>Users may need to create an account to access certain SwiftRide features.</p>
                                <ul>
                                    <li>Provide accurate registration information.</li>
                                    <li>Keep login information confidential.</li>
                                    <li>Do not misuse your account.</li>
                                    <li>Report unauthorized account activity.</li>
                                </ul>
                            </div>

                            <div className="intro" id="ride">

                                <h3>05. Ride Booking</h3>
                                <p>Users can request a ride by entering their pickup and destination details and selecting an available service.</p>
                                <ul>
                                    <li>Provide correct pickup and drop-off locations.</li>
                                    <li>Check ride details before confirming.</li>
                                    <li>Ride requests depend on service availability.</li>
                                    <li>Booking confirmation will be communicated through the platform.</li>
                                </ul>
                            </div>

                            <div className="intro" id="pricing">

                                <h3>06. Pricing & Payments</h3>
                                <p>Applicable fares and charges will be displayed through the platform where available. Final charges may depend on the applicable pricing rules and additional disclosed fees.</p>
                                <ul>
                                    <li>Check the fare information before booking.</li>
                                    <li>Use the payment methods supported by the platform.</li>
                                    <li>Complete applicable ride payments.</li>
                                    <li>Report incorrect charges to customer support.</li>
                                </ul>
                            </div>

                            <div className="intro" id="cancel">

                                <h3>07. Cancellation & Refunds</h3>
                                <p>Ride requests may be cancelled according to the applicable cancellation rules.</p>
                                <ul>
                                    <li>Cancellation charges may apply where disclosed.</li>
                                    <li>Refund eligibility depends on the applicable policy.</li>
                                    <li>Incorrect payment charges can be reported to support.</li>
                                </ul>

                                <p>For further details, please refer to our <Link to="/cancellation">Cancellation & Refund Policy.</Link></p>
                            </div>

                            <div className="intro" id="response">

                                <h3>08. User Responsibilities</h3>
                                <p>Users are expected to:</p>
                                <ul>
                                    <li>Treat drivers and passengers respectfully.</li>
                                    <li>Provide correct ride information.</li>
                                    <li>Follow applicable laws and safety requirements.</li>
                                    <li>Avoid damaging vehicles or property.</li>
                                    <li>Not misuse the SwiftRide platform.</li>
                                </ul>
                            </div>

                            <div className="intro" id="driver">

                                <h3>09. Driver Responsibilities</h3>
                                <p>Drivers using the SwiftRide platform are expected to follow applicable requirements and platform policies.</p>
                                <ul>
                                    <li>Maintain valid driving and vehicle documents.</li>
                                    <li>Follow applicable traffic laws.</li>
                                    <li>Maintain vehicle safety and condition.</li>
                                    <li>Treat customers professionally.</li>
                                </ul>
                            </div>

                            <div className="intro" id="privacy">

                                <h3>10. Privacy Policy</h3>
                                <p>SwiftRide handles personal information according to its Privacy Policy and applicable data protection requirements.</p>
                                <p>Read our<Link to="/privacy"> Privacy Policy </Link>to understand how your information is collected, used and protected.</p>
                            </div>

                            <div className="intro" id="safety">

                                <h3>11. Safety Guidelines</h3>  
                                <p>Users and drivers must follow applicable safety guidelines during their journeys. Any safety concern or incident should be reported through the available SwiftRide support channels.</p>
                                <p>Please visit our<Link to="/safety"> Safety Page </Link>for more information.</p>
                            </div>

                            <div className="intro" id="limit">

                                <h3>12. Limitation of Liability</h3>  
                                <p>The responsibilities of SwiftRide and relevant service providers depend on the nature of the services and applicable law.</p>
                                <p>Nothing in these Terms excludes or limits liability or consumer rights that cannot legally be excluded or limited.</p>
                            </div>

                            <div className="intro" id="change">

                                <h3>13. Changes to Terms</h3>  
                                <p>SwiftRide may update these Terms when necessary. Revised Terms will be published on this page with an updated effective or revision date.</p>
                            </div>

                            <div className="contact-intro intro" id="contact">

                                <h3>14. Contact Us</h3>  
                                <p>If you have any questions about these Terms & Conditions, please contact our support team.</p>

                                <Link className="flex flex-align intro-link" to="/contact"><span>Contact Support</span><FaArrowRightLong/></Link>
                            </div>

                            <div className="thanks flex flex-align gap-10">
                                <FaShieldAlt />
                                <p>Thank you for choosing SwiftRide.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Terms;