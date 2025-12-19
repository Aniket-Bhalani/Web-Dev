import React from "react";
import Slider from "react-slick";
import { FaStar } from "react-icons/fa6";
import { FaRegStar } from "react-icons/fa";
import { FaStarHalfStroke } from "react-icons/fa6";

function Clients(){
    var clientSlide = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
    };
    return(
        <div className="spacer">
            <div className="container testimonial">
                <div className="heading">Our Happy Clients</div>
                <div className="slider-container">
                    <Slider {...clientSlide} className="client-slide">
                        <div>
                            <div className="testi">
                                <div className="testi-img">
                                    <img src={require('../Image/testi-1.png')} alt="" />
                                </div>
                                <div className="team-text">
                                    <h4 className="tm-title font">Kevin Peterson</h4>
                                    <p className="tm-post red">Manager</p>
                                    <p className="tm-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
                                    <div className="tm-ratings"></div>
                                    <div className="tm-rate flex wrap red"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar /></div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="testi">
                                <div className="testi-img">
                                    <img src={require('../Image/testi-2.png')} alt="" />
                                </div>
                                <div className="team-text">
                                    <h4 className="tm-title font">Jacks cock</h4>
                                    <p className="tm-post red">Manager</p>
                                    <p className="tm-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
                                    <div className="tm-ratings"></div>
                                    <div className="tm-rate flex wrap red"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaRegStar /></div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="testi">
                                <div className="testi-img">
                                    <img src={require('../Image/testi-3.png')} alt="" />
                                </div>
                                <div className="team-text">
                                    <h4 className="tm-title font">John Peterson</h4>
                                    <p className="tm-post red">Manager</p>
                                    <p className="tm-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
                                    <div className="tm-ratings"></div>
                                    <div className="tm-rate flex wrap red"><FaStar /> <FaStar /> <FaStar /> <FaRegStar /><FaRegStar /></div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <div className="testi">
                                <div className="testi-img">
                                    <img src={require('../Image/testi-4.png')} alt="" />
                                </div>
                                <div className="team-text">
                                    <h4 className="tm-title font">Michle Brown</h4>
                                    <p className="tm-post red">Manager</p>
                                    <p className="tm-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.</p>
                                    <div className="tm-ratings"></div>
                                    <div className="tm-rate flex wrap red"><FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStarHalfStroke /></div>
                                </div>
                            </div>
                        </div>
                    </Slider>
                </div>

            </div>
        </div>
    )
}

export default Clients;