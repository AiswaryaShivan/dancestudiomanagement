import { Link } from "react-router-dom";
import { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
      
        <div className="hamburger" onClick={() => setOpen(!open)}>
          ☰
        </div>

     
        <div className="nav-left">
          <Link to="/classes">Classes</Link>
          <Link to="/about">About</Link>
          <span>224 Nostrand Ave, Brooklyn, NY</span>
        </div>

   
        <div className="nav-right">
          <h2>Movement Studios.</h2>
        </div>
      </nav>

     
      {open && (
        <div className="mobile-menu">
          <Link to="/classes" onClick={() => setOpen(false)}>
            Classes
          </Link>
          <Link to="/about" onClick={() => setOpen(false)}>
            About us
          </Link>
          <button>Book with us</button>
        </div>
      )}
    </>
  );
}

export default Navbar;
