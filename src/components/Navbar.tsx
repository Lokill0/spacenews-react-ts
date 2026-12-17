import { Link } from "react-router-dom";

const Navbar = () => {
    return (
        <header className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="brand">
                    🚀 SpaceNews <span>TS</span>
                </Link>
                <nav>
                    <Link to="/" className="nav-link">
                        Home
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Navbar;