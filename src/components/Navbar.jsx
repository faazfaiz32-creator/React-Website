
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav>
            <h2 className="logo">My Website</h2>

            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/About">About</Link></li>
                <li><Link to="/Service">Services</Link></li>
                <li><Link to="/Contact">Contacts</Link></li>
                
                
            </ul>

            <button>
                <Link to="/Login">LogOut</Link>
            </button>
        </nav>
    );
}

export default Navbar;
