import "./Navbar.css";

import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { FiSearch, FiBell } from "react-icons/fi";
import avatar from "../../assets/avatar.png";

function Navbar() {
  return (
    <header className="navbar">

      <div className="navbar-left">
        <button className="menu-btn">
          <HiOutlineMenuAlt2 />
        </button>

        <h2 className="navbar-title">Dashboard</h2>
      </div>
      <div className="navbar-right">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search Project ..."
          />
          <FiSearch className="search-icon" />
        </div>

        <div className="notification">
          <FiBell className="bell-icon" />
          <span className="badge">12</span>
        </div>

        <img
          src={avatar}
          alt="Avatar"
          className="profile-avatar"
        />
      </div>
    </header>
  );
}

export default Navbar;