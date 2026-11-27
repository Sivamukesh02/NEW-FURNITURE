import React from "react";
import { NavLink } from "react-router-dom";
import '../assets/Style/style.css';

import sofa from '../assets/Image/sofahero.png';
import light from '../assets/Image/sofalight.png';
import frame1 from '../assets/Image/f1.png';
import frame2 from '../assets/Image/f2.png';
import frame3 from '../assets/Image/f3.png';

function Hero(){
    return(<>
        <section className="hero-section">

            {/* Left side content */}
            <div className="hero-content" data-aos="fade-right">
                <p className="hero-small-title">DAS & CO FURNITURE</p>

                <h1 className="hero-slogan">
                    Comfort You <br />
                    Can Sink Into
                </h1>

                <p className="hero-text">
                    Handcrafted sofas, chairs and decor made for your home.
                    Pick the style you love and make every corner feel special.
                </p>

                <div className="hero-buttons">
                    <NavLink to="/products" className="hero-btn-fill">Shop Now</NavLink>
                    <NavLink to="/about" className="hero-btn-outline">Explore</NavLink>
                </div>
            </div>

            {/* Wall frames */}
            <div className="hero-frames" data-aos="zoom-in" data-aos-delay="400">
                <img src={frame1} alt="frame 1" className="hero-frame1" />
                <img src={frame2} alt="frame 2" className="hero-frame2" />
                <img src={frame3} alt="frame 3" className="hero-frame3" />
            </div>

            {/* Floor lamp */}
            <img
                src={light}
                alt="lamp"
                className="hero-lamp"
                data-aos="fade-left"
                data-aos-delay="600"
            />

            {/* Sofa */}
            <img
                src={sofa}
                alt="sofa"
                className="hero-sofa"
                data-aos="fade-up"
                data-aos-delay="200"
            />

        </section>
    </>);
}
export default Hero;