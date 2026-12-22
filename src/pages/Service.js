    import { Link } from "react-router-dom";
    import "./Service.css";
    import { FaArrowRightLong, FaRoute } from "react-icons/fa6";
    import { FaLocationDot } from "react-icons/fa6";
    import { FaCheckCircle } from "react-icons/fa";
    import { FaCheck } from "react-icons/fa";
    import { FaCity } from "react-icons/fa6";
    import { FaMapMarkedAlt } from "react-icons/fa";
    import { FaCalendarCheck } from "react-icons/fa";
    import { FaCarSide } from "react-icons/fa6";
    import { FaCompass } from "react-icons/fa";
    import { FaCalendarAlt } from "react-icons/fa";
    import { FaPlus } from "react-icons/fa";

    function Service() {
        return (
            <>
                <div className="service-page">
                    <div className="container">
                        <div className="service1 flex flex-align">
                            <div className="serive1-block1">
                                <div className="service1-eyebrow flex flex-align gap-10">
                                    <FaRoute />
                                    <div>OUR SERVICES</div>
                                </div>

                                <div className="service1-txt">
                                    <h1>Every Journey Has
                                        <span> Its Own Way.</span></h1>
                                    <p>From everyday city travel to long-distance journeys, discover convenient transportation solutions designed around your plans.</p>
                                    <div className="service1-link flex flex-align gap-20">
                                        <a href="#services-list" className="service1-link1 flex flex-align gap-10"><span>Explore Services</span><FaArrowRightLong /></a>
                                        <Link to="/contact" className="service1-link2 flex">Contact Us</Link>
                                    </div>
                                    <div className="service1-ext flex flex-align gap-10"><FaCheckCircle /><span>One platform. Multiple ways to travel.</span></div>
                                </div>
                            </div>

                            <div className="service1-block2">
                                <img src={require("../assets/serivce-hero.jpg")} />
                                <div className="service1-float flex flex-align gap-20">
                                    <FaLocationDot className="service1-icon" />
                                    <div className="float-txt">
                                        <h4>Travel Your Way</h4>
                                        <div>Explore more possibilities</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="service2-page" id="services-list">
                    <div className="container">
                        <div className="service2">
                            <div className="serive2-heading">
                                <div className="service2-eyebrow">
                                    <div>WHAT WE OFFER</div>
                                </div>

                                <div className="service2-txt">
                                    <h1>Services For Every Kind Of Journey</h1>
                                    <p>Whether you are travelling nearby or planning a longer journey, find a service that fits your needs.</p>
                                </div>
                            </div>

                            <div className="service2-grid flex gap-20">
                                <div className="service2-box">
                                    <img src={require("../assets/box1.jpg")} />
                                    <div className="box-content">
                                        <div className="box-txt">
                                            <FaCity className="box-icons" />

                                            <h3>Everyday City Travel</h3>
                                            <p>Convenient transportation for daily commuting, shopping and local journeys.</p>
                                        </div>

                                        <div className="box-list">
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Daily commuting</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Local destinations</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Everyday travel</div>
                                        </div>

                                        <div className="">
                                            <Link className="box-link flex flex-align"><span>Explore Service</span><FaArrowRightLong /></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="service2-box">
                                    <div className="float-status flex flex-align">Available</div>
                                    <img src={require("../assets/box1.jpg")} />
                                    <div className="box-content">
                                        <div className="box-txt">
                                            <FaCity className="box-icons" />

                                            <h3>Everyday City Travel</h3>
                                            <p>Convenient transportation for daily commuting, shopping and local journeys.</p>
                                        </div>

                                        <div className="box-list">
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Daily commuting</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Local destinations</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Everyday travel</div>
                                        </div>

                                        <div className="">
                                            <Link className="box-link flex flex-align"><span>Explore Service</span><FaArrowRightLong /></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="service2-box">
                                    <img src={require("../assets/box1.jpg")} />
                                    <div className="box-content">
                                        <div className="box-txt">
                                            <FaCity className="box-icons" />

                                            <h3>Everyday City Travel</h3>
                                            <p>Convenient transportation for daily commuting, shopping and local journeys.</p>
                                        </div>

                                        <div className="box-list">
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Daily commuting</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Local destinations</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Everyday travel</div>
                                        </div>

                                        <div className="">
                                            <Link className="box-link flex flex-align"><span>Explore Service</span><FaArrowRightLong /></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="service2-box">
                                    <img src={require("../assets/box1.jpg")} />
                                    <div className="box-content">
                                        <div className="box-txt">
                                            <FaCity className="box-icons" />

                                            <h3>Everyday City Travel</h3>
                                            <p>Convenient transportation for daily commuting, shopping and local journeys.</p>
                                        </div>

                                        <div className="box-list">
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Daily commuting</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Local destinations</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Everyday travel</div>
                                        </div>

                                        <div className="">
                                            <Link className="box-link flex flex-align"><span>Explore Service</span><FaArrowRightLong /></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="service2-box">
                                    <img src={require("../assets/box1.jpg")} />
                                    <div className="box-content">
                                        <div className="box-txt">
                                            <FaCity className="box-icons" />

                                            <h3>Everyday City Travel</h3>
                                            <p>Convenient transportation for daily commuting, shopping and local journeys.</p>
                                        </div>

                                        <div className="box-list">
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Daily commuting</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Local destinations</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Everyday travel</div>
                                        </div>

                                        <div className="">
                                            <Link className="box-link flex flex-align"><span>Explore Service</span><FaArrowRightLong /></Link>
                                        </div>
                                    </div>
                                </div>

                                <div className="service2-box">
                                    <img src={require("../assets/box1.jpg")} />
                                    <div className="box-content">
                                        <div className="box-txt">
                                            <FaCity className="box-icons" />

                                            <h3>Everyday City Travel</h3>
                                            <p>Convenient transportation for daily commuting, shopping and local journeys.</p>
                                        </div>

                                        <div className="box-list">
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Daily commuting</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Local destinations</div>
                                            <div className="flex flex-align gap-10"><FaCheck className="service2-check" /> Everyday travel</div>
                                        </div>

                                        <div className="">
                                            <Link className="box-link flex flex-align"><span>Explore Service</span><FaArrowRightLong /></Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="service3-page">
                    <div className="container">
                        <div className="service3 flex ">
                            <img src={require("../assets/lambo.jpg")} className="service3-img" />

                            <div className="service3-content">
                                <div className="service3-eyebrow">A BETTER WAY TO TRAVEL</div>
                                <h2>Transportation That Fits Your Plans.</h2>
                                <p>Different destinations need different travel solutions. SwiftRide aims to bring flexible transportation experiences together in one platform.</p>

                                <div className="service3-list flex gap-20">
                                    <div className="flex flex-align gap-10">
                                        <FaMapMarkedAlt className="service3-icon" />
                                        <div className="list-txt">
                                            <h4>Flexible Destinations</h4>
                                            <p>Plan journeys according to your travel needs.</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-align gap-10">
                                        <FaCalendarCheck className="service3-icon" />
                                        <div className="list-txt">
                                            <h4>Flexible Destinations</h4>
                                            <p>Plan journeys according to your travel needs.</p>
                                        </div>
                                    </div>

                                    <div className="flex flex-align gap-10">
                                        <FaCarSide className="service3-icon" />

                                        <div className="list-txt">
                                            <h4>Flexible Destinations</h4>
                                            <p>Plan journeys according to your travel needs.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </div>
                </div>

                <div className="service4page">
                    <div className="container">
                        <div className="service4">
                            <div className="serive4-heading">
                                <div className="service4-eyebrow">
                                    <div>SIMPLE & CONVENIENT</div>
                                </div>

                                <div className="service4-txt">
                                    <h2>Plan Your Journey In Three Steps</h2>
                                    <p>Getting started with SwiftRide is simple.</p>
                                </div>
                            </div>

                            <div className="service4-grid flex gap-20">
                                <div className="service4-box">
                                    <div className="index">01</div>
                                    <FaCompass className="service4-icon" />
                                    <div className="box-data">
                                        <h3>Choose A Service</h3>
                                        <p>Find a transportation service that matches your journey.</p>
                                    </div>
                                </div>

                                <div className="service4-box">
                                    <div className="index">02</div>
                                    <FaCalendarAlt className="service4-icon" />
                                    <div className="box-data">
                                        <h3>Plan Your Trip</h3>
                                        <p>Enter your travel details and preferred schedule.</p>
                                    </div>
                                </div>

                                <div className="service4-box">
                                    <div className="index">03</div>
                                    <FaRoute className="service4-icon" />
                                    <div className="box-data">
                                        <h3>Start Your Journey</h3>
                                        <p>Confirm your booking when the selected service is available.</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="service5-page">
                    <div className="container">
                        <div className="service5">
                            <div className="service5-heading">
                                <div className="service5-eyebrow">
                                    NEED HELP?
                                </div>

                                <div className="service5-txt">
                                    <h2>Frequently Asked Questions</h2>
                                    <p>Find answers to common questions about our services.</p>
                                </div>
                            </div>

                            <div className="service5-q">
                                <div className="q-a">
                                    <div className="q">
                                        <span>What services does SwiftRide offer?</span><FaPlus className="q-icon" />
                                    </div>

                                    <div className="a">
                                        SwiftRide currently focuses on everyday city travel. Additional services are planned for the future.
                                    </div>

                                    <div></div>
                                </div>

                                <div className="q-a">
                                    <div className="q">
                                        <span>Can I book an outstation ride?</span><FaPlus className="q-icon" />
                                    </div>

                                    <div className="a">
                                        Outstation travel is a planned service. Availability will be announced when launched.
                                    </div>

                                    <div></div>
                                </div>

                                <div className="q-a">
                                    <div className="q">
                                        <span>Does SwiftRide provide airport transfers?</span><FaPlus className="q-icon" />
                                    </div>

                                    <div className="a">
                                        Airport transfers are planned as an additional transportation service.
                                    </div>

                                    <div></div>
                                </div>


                                <div className="q-a">
                                    <div className="q">
                                        <span>Can I book a vehicle for multiple hours?</span><FaPlus className="q-icon" />
                                    </div>

                                    <div className="a">
                                        Hourly rentals are a proposed future service.
                                    </div>

                                    <div></div>
                                </div>


                                <div className="q-a">
                                    <div className="q">
                                        <span>How can I book an available ride?</span><FaPlus className="q-icon" />
                                    </div>

                                    <div className="a">
                                        Visit our Ride page, enter your pickup and destination details, and follow the booking process.
                                    </div>

                                    <div></div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="service6-page">
                    <div className="container">

                        <div className="service6 flex flex-align">
                            <div className="service6-txt">
                                <div className="service6-eyebrow">
                                    YOUR NEXT JOURNEY STARTS HERE
                                </div>

                                <h2>Ready To Explore With SwiftRide?</h2>

                                <p>Discover convenient city travel with SwiftRide.</p>
                            </div>


                            <Link className="service6-link  flex flex-align gap-10" to="/ride"><span>Book Your Ride</span><FaArrowRightLong /></Link>
                        </div>
                    </div>
                </div>

            </>
        )
    }

    export default Service;