import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import "../../Styles/Footer.css";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="main-footer">
            <div className="footer-inner">

                {/* Brand */}
                <div className="footer-col">
                    <h4 className="footer-logo">🥗 HealthyLife</h4>
                    <p className="footer-text">
                        Eat better. Feel better. Plan smarter every single day.
                    </p>

                    <div className="footer-social">
                        <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="#" aria-label="Twitter"><FaTwitter /></a>
                        <a href="#" aria-label="Instagram"><FaInstagram /></a>
                    </div>
                </div>

                {/* Links */}
                <div className="footer-col">
                    <h5>Quick Links</h5>
                    <ul>
                        <li>About</li>
                        <li>Diet Plans</li>
                        <li>Recipes</li>
                        <li>Blog</li>
                    </ul>
                </div>

                {/* Support */}
                <div className="footer-col">
                    <h5>Support</h5>
                    <ul>
                        <li>Contact</li>
                        <li>FAQ</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div className="footer-col">
                    <h5>Newsletter</h5>
                    <p>Subscribe for health tips & offers</p>

                    <form className="footer-form" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Your email" required />
                        <button type="submit">Subscribe</button>
                    </form>
                </div>

            </div>

            {/* Bottom bar */}
            <div className="footer-bar">
                © {year} HealthyLife. All rights reserved.
            </div>
        </footer>
    );
}
