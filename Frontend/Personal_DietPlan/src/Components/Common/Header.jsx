import { Link, useLocation } from "react-router-dom";
import "../../Styles/Header.css";

const Header = () => {
    const location = useLocation();

    // Function to highlight active nav link
    const isActive = (path) => (location.pathname === path ? "nav-link-active" : "");

    return (
        <header className="main-header">
            <div className="header-inner">

                {/* Logo */}
                <Link to="/" className="name-logo">
                    <span className="logo-icon">🥗</span>
                    Healthy<span>Life</span>
                </Link>

                {/* Navigation Links */}
                <nav className="header-nav">
                    <Link to="/" className={`nav-link ${isActive("/")}`}>
                        Home
                    </Link>

                    <Link to="/diet-plan" className={`nav-link ${isActive("/diet-plan")}`}>
                        Diet Plan
                    </Link>

                    <Link to="/diet-plan-table" className={`nav-link ${isActive("/diet-plan-table")}`}>
                        Diet Plan Result
                    </Link>

                </nav>

                {/* Header Actions */}
                <div className="header-actions">
                    <Link to="/login" className="header-btn header-btn-outline">
                        Login
                    </Link>

                    <Link to="/register" className="header-btn header-btn-outline">
                        Sign Up
                    </Link>
                </div>

            </div>
        </header>
    );
};

export default Header;
