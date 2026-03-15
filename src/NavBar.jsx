// component/NavBar.js
import { NavLink } from "react-router-dom";
import "./NavBar.css"

const NavBar = () => {
  return (
    <nav>
      <ul className="nav-list">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/experiences">Experiences</NavLink>
          <NavLink to="/contact">Contact</NavLink>
      </ul>
    </nav>
  );
};

export default NavBar;