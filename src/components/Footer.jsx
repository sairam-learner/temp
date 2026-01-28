import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-col">
                        <h4>IEEE Account</h4>
                        <ul>
                            <li><a href="#">Change Username/Password</a></li>
                            <li><a href="#">Update Address</a></li>
                            <li><a href="#">Payment Options</a></li>
                            <li><a href="#">Order History</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>Need Help?</h4>
                        <ul>
                            <li><a href="#">US & Canada: +1 800 678 4333</a></li>
                            <li><a href="#">Worldwide: +1 732 981 0060</a></li>
                            <li><a href="#">Contact & Support</a></li>
                        </ul>
                    </div>
                    <div className="footer-col">
                        <h4>About IEEE Xplore</h4>
                        <ul>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Accessibility</a></li>
                            <li><a href="#">Partners</a></li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    © Copyright 2024 IEEE - All rights reserved. Use of this Web site signifies your agreement to the terms and conditions.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
