import React, { useContext } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AiFillTwitterCircle } from 'react-icons/ai';
import {
    FaFacebook,
    FaInstagramSquare,
    FaYoutube,
    FaLinkedin,
} from 'react-icons/fa';
import Logo from '../assets/kids-logo-o.png';
import { AuthContext } from '../provider/AuthContext';

const Footer = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="bg-linear-to-t from-[#9ffef9] to-[#b49ef9] ">
            <footer className="footer sm:footer-horizontal text-black font-medium py-10 max-w-7xl mx-auto px-5 flex flex-col md:flex-row justify-between gap-10">
                {/* Logo & About */}
                <div className="flex flex-col items-start">
                    <NavLink to="/">
                        <img
                            src={Logo}
                            alt="Toy Center"
                            className="w-32 mb-3"
                        />
                    </NavLink>
                    <p className="max-w-xs text-gray-700">
                        Bringing joy and creativity to children through
                        high-quality toys.
                    </p>
                </div>

                {/* Quick Links */}
                <nav className="flex flex-col gap-2">
                    <h6 className="font-bold text-xl mb-2">Quick Links</h6>
                    <NavLink
                        to="/"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Home
                    </NavLink>
                    <NavLink
                        to="/all-items"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        All Items
                    </NavLink>
                    <NavLink
                        to="/about"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        About Us
                    </NavLink>
                    <NavLink
                        to="/contact"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Contact
                    </NavLink>
                    <NavLink
                        to="/support"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Support
                    </NavLink>
                    {user && (
                        <NavLink
                            to="/profile"
                            className="link link-hover hover:text-purple-700 transition-colors">
                            My Profile
                        </NavLink>
                    )}
                </nav>

                {/* Legal Links */}
                <nav className="flex flex-col gap-2">
                    <h6 className="font-bold text-xl mb-2">Legal</h6>
                    <Link
                        to="/terms"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Terms & Conditions
                    </Link>
                    <Link
                        to="/privacy"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Privacy Policy
                    </Link>
                    <Link
                        to="/cookies"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Cookie Policy
                    </Link>
                    <Link
                        to="/security"
                        className="link link-hover hover:text-purple-700 transition-colors">
                        Security
                    </Link>
                </nav>

                {/* Social Media */}
                <nav className="flex flex-col gap-2">
                    <h6 className="font-bold text-xl mb-2">Follow Us</h6>
                    <div className="flex gap-3 text-2xl">
                        <a
                            href="https://www.facebook.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 hover:text-purple-700 transition-colors">
                            <FaFacebook />
                        </a>
                        <a
                            href="https://www.linkedin.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-500 hover:text-purple-700 transition-colors">
                            <FaLinkedin />
                        </a>
                        <a
                            href="https://twitter.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-cyan-400 hover:text-purple-700 transition-colors">
                            <AiFillTwitterCircle />
                        </a>
                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-pink-500 hover:text-purple-700 transition-colors">
                            <FaInstagramSquare />
                        </a>
                        <a
                            href="https://www.youtube.com/"
                            target="_blank"
                            rel="noreferrer"
                            className="text-red-500 hover:text-purple-700 transition-colors">
                            <FaYoutube />
                        </a>
                    </div>
                </nav>
            </footer>

            {/* Copyright */}
            <div className="text-center font-medium bg-linear-to-b from-[#9ffef9] to-[#b49ef9] py-3 mt-5">
                <p>
                    Copyright © {new Date().getFullYear()} Toy Center. All
                    rights reserved.
                </p>
            </div>
        </div>
    );
};

export default Footer;
