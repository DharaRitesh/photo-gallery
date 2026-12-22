import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>📷 Photo Gallery</h2>
      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/add">Add Photo</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
