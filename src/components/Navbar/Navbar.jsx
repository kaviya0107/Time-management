import "./Navbar.css";

import {
  FiMenu,
  FiSearch,
  FiBell
} from "react-icons/fi";

function Navbar() {
  return (
    <header className="navbar">

      <div className="nav-left">

        <button className="menu-btn">
          <FiMenu />
        </button>

        <h2>Dashboard</h2>

      </div>

      <div className="nav-right">

        <div className="search-box">

          <input
            type="text"
            placeholder="Search Project..."
          />

          <FiSearch className="search-icon"/>

        </div>

        <button className="icon-btn">
          <FiBell />
          <span className="badge">2</span>
        </button>

        <div className="profile">

          <div className="profile-text">
            <h4>Manjay Gupta</h4>
            <p>UI/UX Designer</p>
          </div>

          <div className="profile-img">
            
          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;