import React from "react";
import { NavLink } from "react-router-dom";
import { FiTruck, FiShield, FiRefreshCw, FiCheckCircle } from "react-icons/fi";
import '../assets/Style/style.css';

import chair from '../assets/Image/ch.png';
import chair2 from '../assets/Image/cg.png';

import bed from '../assets/Image/bed.jpg';
import chair1 from '../assets/Image/ch1.jpg';
import table from '../assets/Image/table.jpg';
import sofa from '../assets/Image/sofa.jpg';

// Product list
const products = [
    {
        id: 1,
        name: "Bed",
        image: bed,
        price: "₹24,999",
        text: "Soft mattress base with a strong wooden frame for peaceful sleep.",
    },
    {
        id: 2,
        name: "Chair",
        image: chair1,
        price: "₹4,999",
        text: "Comfortable seat with a smooth finish that suits every room.",
    },
    {
        id: 3,
        name: "Table",
        image: table,
        price: "₹12,999",
        text: "Strong and simple table for dining, work or daily use.",
    },
    {
        id: 4,
        name: "Sofa",
        image: sofa,
        price: "₹32,999",
        text: "Deep cushions and soft fabric to relax with your family.",
    },
];

function Contant(){

    // Form submit aanapo page reload aagama irukka
    function handleSubmit(e){
        e.preventDefault();
        alert("Thank you! We will contact you soon.");
        e.target.reset();
    }

    return(<>
        <section className="contant-section">

            {/* Top 3 cards */}
            <div className="contant-top">
                <div className="contant-cards">

                    <div className="contant-card" data-aos="fade-up">
                        <div className="contant-icon">
                            <FiTruck />
                        </div>
                        <h3 className="contant-card-title">Free Delivery</h3>
                        <p className="contant-card-text">
                            We deliver your furniture to your doorstep
                            safely and on time, at no extra cost.
                        </p>
                    </div>

                    <div className="contant-card" data-aos="fade-up" data-aos-delay="200">
                        <div className="contant-icon">
                            <FiShield />
                        </div>
                        <h3 className="contant-card-title">2 Year Warranty</h3>
                        <p className="contant-card-text">
                            Every piece is built with strong wood and fabric,
                            and comes with a full warranty.
                        </p>
                    </div>

                    <div className="contant-card" data-aos="fade-up" data-aos-delay="400">
                        <div className="contant-icon">
                            <FiRefreshCw />
                        </div>
                        <h3 className="contant-card-title">Easy Returns</h3>
                        <p className="contant-card-text">
                            Not happy with your furniture? Return it within
                            30 days, no questions asked.
                        </p>
                    </div>

                </div>
            </div>

            {/* Product cards - hover panna flip aagum */}
            <div className="product-area">

                <h2 className="product-heading" data-aos="fade-up">Our Products</h2>

                <div className="product-grid">
                    {products.map((item) => (
                        <div className="product-card" key={item.id} data-aos="zoom-in">
                            <div className="product-inner">

                                {/* Front side */}
                                <div className="product-front">
                                    <img src={item.image} alt={item.name} className="product-img" />
                                    <h3 className="product-name">{item.name}</h3>
                                </div>

                                {/* Back side */}
                                <div className="product-back">
                                    <h3 className="product-back-name">{item.name}</h3>
                                    <p className="product-price">{item.price}</p>
                                    <p className="product-text">{item.text}</p>
                                    <button className="product-btn">Buy Now</button>
                                </div>

                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Bottom: chair left, content next to it, stats on right */}
            <div className="contant-bottom">

                {/* Green capsule with chair */}
                <div className="contant-capsule" data-aos="fade-right">

                    <img src={chair2} alt="chair" className="contant-chair-img" />

                    <div className="contant-capsule-text">
                        <h2 className="contant-chair-title">Classic Wooden Chair</h2>
                        <p className="contant-chair-text">
                            Soft seat, strong wood and a shape that suits every room.
                        </p>
                        <NavLink to="/products" className="contant-chair-btn">Shop Now</NavLink>
                    </div>

                </div>

                {/* Right side stats */}
                <div className="contant-stats" data-aos="fade-left">
                    <div className="contant-stat">
                        <h2 className="contant-stat-number">12K+</h2>
                        <p className="contant-stat-text">Chairs Delivered</p>
                    </div>
                    <div className="contant-stat">
                        <h2 className="contant-stat-number">8K+</h2>
                        <p className="contant-stat-text">Sofas Sold</p>
                    </div>
                    <div className="contant-stat">
                        <h2 className="contant-stat-number">15K+</h2>
                        <p className="contant-stat-text">Happy Customers</p>
                    </div>
                </div>

            </div>

            {/* About section - content left, sofa image right */}
            <div className="about-area">

                <div className="about-box">

                    <div className="about-content" data-aos="fade-right">
                        <p className="about-small-title">WHO WE ARE</p>
                        <h2 className="about-heading">About DAS & Co Furniture</h2>

                        <p className="about-text">
                            DAS & Co Furniture started with one simple idea: every home
                            deserves furniture that is comfortable, strong and beautiful.
                            From a small workshop, we have grown into a trusted name for
                            families who want quality at a fair price.
                        </p>

                        <p className="about-text">
                            Each sofa, bed, chair and table is made by skilled craftsmen
                            using seasoned wood and soft, long-lasting fabric. We check
                            every piece carefully before it reaches your doorstep.
                        </p>

                        <ul className="about-list">
                            <li className="about-list-item">
                                <FiCheckCircle className="about-list-icon" />
                                <span>Strong wood and quality fabric</span>
                            </li>
                            <li className="about-list-item">
                                <FiCheckCircle className="about-list-icon" />
                                <span>Designs that suit every room</span>
                            </li>
                            <li className="about-list-item">
                                <FiCheckCircle className="about-list-icon" />
                                <span>Friendly service after you buy</span>
                            </li>
                        </ul>
                    </div>

                    <div className="about-image-box" data-aos="fade-left">
                        <img src={sofa} alt="sofa" className="about-image" />
                    </div>

                </div>

            </div>

            {/* Contact form - black and white */}
            <div className="contact-area">

                <h2 className="contact-heading" data-aos="fade-up">Contact</h2>

                <form className="contact-form" onSubmit={handleSubmit} data-aos="fade-up">

                    <div className="contact-row">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="contact-input"
                            required
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="contact-input"
                            required
                        />
                    </div>

                    <input
                        type="text"
                        placeholder="Subject"
                        className="contact-input"
                    />

                    <textarea
                        placeholder="Your Message"
                        className="contact-textarea"
                        required
                    ></textarea>

                    <button type="submit" className="contact-btn">Send Message</button>

                </form>

            </div>

        </section>
    </>);
}
export default Contant;