import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import '../assets/Style/style.css';

function Navbar(){


    return(<>
        <nav className="navbar" data-aos="fade-down">

            {/* Website logo / heading */}
            <h1 className="navbar-logo">DAS & CO</h1>

            {/* Menu links */}
            <ul className="navbar-links">
                <li>
                    <NavLink to="/" className="navbar-link">Home</NavLink>
                </li>
                <li>
                    <NavLink to="/products" className="navbar-link">Products</NavLink>
                </li>
                <li>
                    <NavLink to="/about" className="navbar-link">About</NavLink>
                </li>
                <li>
                    <NavLink to="/contact" className="navbar-link">Contact</NavLink>
                </li>
            </ul>

            {/* Login button */}
            <NavLink to="/login" className="navbar-login">Login</NavLink>

        </nav>
    </>);
}
export default Navbar;