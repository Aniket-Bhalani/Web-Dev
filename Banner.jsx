import React, { useState } from "react";
import Slider from "react-slick";
import img1 from "../Image/1.jpg";
import img2 from "../Image/2.jpg";
import img3 from "../Image/3.jpg";
import img4 from "../Image/4.jpg";
import img5 from "../Image/5.jpg";
import img6 from "../Image/6.jpg";

function Banner() {
    const [activeSlide2, setActiveSlide2] = useState(0);
    var banner = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
        afterChange: current => setActiveSlide2(current),
    };
    return (
        <div>
            <div className="slider-container">
                <Slider {...banner} className="banner-slide">
                    <div>
                        <div className="s-item">
                            <div className="banner-image" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),url("${img1}")`,}}>
                                <div class="container">
                                    <div class="text_inner">
                                        <p class="subtitle">Drone Creative  Template</p>
                                        <h1 class="title font">Machinery commerce <br/>services of <br/>Drone</h1>
                                        <a class="btn" href="#">View More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="s-item">
                            <div className="banner-image" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),url("${img2}")`,}}>
                                <div class="container">
                                    <div class="text_inner">
                                        <p class="subtitle">Drone Creative  Template</p>
                                        <h1 class="title font">Machinery commerce <br/>services of <br/>Drone</h1>
                                        <a class="btn" href="#">View More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="s-item">
                            <div className="banner-image" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),url("${img3}")`,}}>
                                <div class="container">
                                    <div class="text_inner">
                                        <p class="subtitle">Drone Creative  Template</p>
                                        <h1 class="title font">Machinery commerce <br/>services of <br/>Drone</h1>
                                        <a class="btn" href="#">View More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="s-item">
                            <div className="banner-image" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),url("${img4}")`,}}>
                                <div class="container">
                                    <div class="text_inner">
                                        <p class="subtitle">Drone Creative  Template</p>
                                        <h1 class="title font">Machinery commerce <br/>services of <br/>Drone</h1>
                                        <a class="btn" href="#">View More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="s-item">
                            <div className="banner-image" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),url("${img5}")`,}}>
                                <div class="container">
                                    <div class="text_inner">
                                        <p class="subtitle">Drone Creative  Template</p>
                                        <h1 class="title font">Machinery commerce <br/>services of <br/>Drone</h1>
                                        <a class="btn" href="#">View More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="s-item">
                            <div className="banner-image" style={{backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)),url("${img6}")`,}}>
                                <div class="container">
                                    <div class="text_inner">
                                        <p class="subtitle">Drone Creative  Template</p>
                                        <h1 class="title font">Machinery commerce <br/>services of <br/>Drone</h1>
                                        <a class="btn" href="#">View More</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </Slider>
                <p className="dot-count">
                    <span className="big">{activeSlide2 + 1}</span>
                    <small className="small"> /6</small>
                </p>
            </div>
        </div>
    )
}

export default Banner;