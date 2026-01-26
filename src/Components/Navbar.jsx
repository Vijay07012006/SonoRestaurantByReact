import logo from '../assets/Images/Sono-Logo-1.svg';
import { Link } from 'react-router-dom';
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
                            <Link to="/reservation" className="nav-link" style={{ color: "goldenrod" }}>Reservation</Link>
                        </li>

                        {/* MENUS DROPDOWN */}
                        <li className="nav-item dropdown-hover">
                            <span className="nav-link text-white">Menus</span>
                            <ul className="dropdown-menu-custom">
                                {/* <li className='nav-link'><span>À la Carte</span></li> */}
                                <li className="nav-item">
                                    <Link to="/ALaCarte" className="nav-link" style={{ color: "goldenrod" }}>À la Carte</Link>
                                </li>
                                <li className='nav-link'><span>Banquet & Tasting Courses</span></li>
                                <li className='nav-link'><span>Teppanyaki</span></li>
                                <li className='nav-link'><span>Gluten Free & Vegetarian</span></li>
                                <li className='nav-link'><span>Beverages</span></li>
                            </ul>
                        </li>

                        {/* RESTAURANT DROPDOWN */}
                        <li className="nav-item dropdown-hover">
                            <span className="nav-link text-white">Restaurant</span>
                            <ul className="dropdown-menu-custom">
                                <li className='nav-link'><span>Private Dining</span></li>
                                <li className='nav-link'><span>Dining Room</span></li>
                                <li className='nav-link'><span>Teppanyaki</span></li>
                                <li className='nav-link'><span>Authentic Japanese</span></li>
                                <li className='nav-link'><span>Sushi</span></li>
                                <li className='nav-link'><span>Fine Dining</span></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link to="/events" className="nav-link text-white">Events</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/">
                                <img src={logo} alt="Sono Logo" className="logo-img" />
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link to="/sonosakuru" className="nav-link text-white">
                                Sono Sakuru
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link to="/giftcards" className="nav-link text-white">Gift Cards</Link>
                        </li>
                        <li className="nav-item">
                            <Link to="/contacts" className="nav-link text-white">Contacts</Link>
                        </li>

                        <li className="nav-item">
                            <Link to="/contacts" className="nav-link text-white">07 3268 6655</Link>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
