import logo from '../assets/Images/Sono-Logo-1.svg';

const Navbar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-transparent custom-navbar ">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav mx-auto align-items-center">

                        <li className="nav-item">
                            <a href="#" className="nav-link" style={{ color: "goldenrod" }}>Reservation</a>
                        </li>

                        {/* MENUS DROPDOWN */}
                        <li className="nav-item dropdown-hover">
                            <a href='#' className="nav-link text-white">Menus</a>
                            <ul className="dropdown-menu-custom">
                                <li><a href='#'>À la Carte</a></li>
                                <li><a href='#'>Banquet & Tasting Courses</a></li>
                                <li><a href='#'>Teppanyaki</a></li>
                                <li><a href='#'>Gluten Free & Vegetarian</a></li>
                                <li><a href='#'>Beverages</a></li>
                            </ul>
                        </li>

                        {/* RESTAURANT DROPDOWN */}
                        <li className="nav-item dropdown-hover">
                            <a href='#' className="nav-link text-white">Restaurant</a>
                            <ul className="dropdown-menu-custom">
                                <li><a href='#'>Private Dining</a></li>
                                <li><a href='#'>Dining Room</a></li>
                                <li><a href='#'>Teppanyaki</a></li>
                                <li><a href='#'>Authentic Japanese</a></li>
                                <li><a href='#'>Sushi</a></li>
                                <li><a href='#'>Fine Dining</a></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <a href='#' className="nav-link text-white">Events</a>
                        </li>
                        <li className="nav-item">
                            <img src={logo} alt="Sono Logo" className="logo-img" />
                        </li>

                        <li className="nav-item">
                            <a href='#' className="nav-link text-white">Contacts</a>
                        </li>

                        <li className="nav-item">
                            <a href='#' className="nav-link text-white">Gift Cards</a>
                        </li>

                        <li className="nav-item">
                            <a href='#' className="nav-link" style={{ color: "goldenrod" }}>07 3268 6655</a>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
