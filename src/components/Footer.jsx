import React from 'react';
import { AiFillTwitterCircle } from 'react-icons/ai';
import { FaFacebook, FaInstagramSquare, FaYoutube } from 'react-icons/fa';
import { Link } from 'react-router';

const Footer = () => {
    return (
        <div className="bg-linear-to-t from-[#9ffef9] to-[#b49ef9]">
            <footer className="footer sm:footer-horizontal text-black font-medium py-10 max-w-7xl mx-auto px-5">
                <nav>
                    <h6 className="font-bold text-xl mb-2">Services</h6>
                    <a className="link link-hover">Branding</a>
                    <a className="link link-hover">Design</a>
                    <a className="link link-hover">Marketing</a>
                    <a className="link link-hover">Advertisement</a>
                </nav>
                <nav>
                    <h6 className="font-bold text-xl mb-2">Legal</h6>
                    <a className="link link-hover">Terms and Conditions</a>
                    <a className="link link-hover">Privacy Policy</a>
                    <a className="link link-hover">Cookie Policy</a>
                    <a className="link link-hover">Security</a>
                </nav>
                <nav>
                    <h6 className="font-bold text-xl mb-2">Social Media </h6>
                    <div className="grid grid-flow-col gap-3 text-2xl">
                        <Link to={'https://www.facebook.com/'}>
                            <FaFacebook />
                        </Link>
                        <Link to={'https://x.com'}>
                            <AiFillTwitterCircle />
                        </Link>
                        <Link to={'https://www.instagram.com'}>
                            <FaInstagramSquare />
                        </Link>
                        <Link to={'https://www.youtube.com/'}>
                            <FaYoutube />
                        </Link>
                    </div>
                </nav>
            </footer>
            <div className="text-center font-medium bg-linear-to-b from-[#9ffef9] to-[#b49ef9] py-3">
                <p>
                    Copyright © {new Date().getFullYear()} - All right reserved
                </p>
            </div>
        </div>
    );
};

export default Footer;
