import React from "react";
import { NavLink } from "react-router-dom";
import { FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import '../assets/Style/style.css';

function Footer(){
    return(<>
        <footer className="footer-section">

            <div className="footer-top">

                {/* Heading, slogan and social icons */}
                <div className="footer-box" data-aos="fade-up">
                    <h2 className="footer-logo">DAS & CO</h2>
                    <p className="footer-slogan">Comfort You Can Sink Into</p>

                    <div className="footer-social">
                        <a href="#" className="footer-social-icon">
                            <FaFacebookF />
                        </a>
                        <a href="#" className="footer-social-icon">
                            <FaWhatsapp />
                        </a>
                        <a href="#" className="footer-social-icon">
                            <FaInstagram />
                        </a>
                    </div>
                </div>

                {/* Services */}
                <div className="footer-box" data-aos="fade-up" data-aos-delay="200">
                    <h3 className="footer-title">Services</h3>
                    <ul className="footer-list">
                        <li>Home Delivery</li>
                        <li>Free Installation</li>
                        <li>Custom Furniture</li>
                        <li>Repair & Maintenance</li>
                        <li>Interior Design</li>
                    </ul>
                </div>

                {/* Links */}
                <div className="footer-box" data-aos="fade-up" data-aos-delay="400">
                    <h3 className="footer-title">Links</h3>
                    <ul className="footer-list">
                        <li><NavLink to="/" className="footer-link">Home</NavLink></li>
                        <li><NavLink to="/products" className="footer-link">Products</NavLink></li>
                        <li><NavLink to="/about" className="footer-link">About</NavLink></li>
                        <li><NavLink to="/contact" className="footer-link">Contact</NavLink></li>
                        <li><NavLink to="/login" className="footer-link">Login</NavLink></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="footer-box" data-aos="fade-up" data-aos-delay="600">
                    <h3 className="footer-title">Contact</h3>
                    <ul className="footer-list">
                        <li className="footer-contact-item">
                            <FiPhone className="footer-contact-icon" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="footer-contact-item">
                            <FiMail className="footer-contact-icon" />
                            <span>hello@dasandco.com</span>
                        </li>
                        <li className="footer-contact-item">
                            <FiMapPin className="footer-contact-icon" />
                            <span>12, Main Road, Tamil Nadu, India</span>
                        </li>
                    </ul>
                </div>

            </div>

            {/* Bottom line */}
            <div className="footer-bottom">
                <p className="footer-copy">© 2026 DAS & CO. All rights reserved.</p>
            </div>

        </footer>
    </>);
}
export default Footer;