import "./Sidebar.css";
import {
  MdDashboard,
  MdOutlineAnalytics,
  MdOutlineAccessTime,
  MdOutlineAssignment,
  MdOutlineDescription,
  MdOutlineSettings,
} from "react-icons/md";

const menuItems = [
  {
    id: 1,
    title: "Dashboard",
    icon: <MdDashboard />,
    active: true,
  },
  {
    id: 2,
    title: "Analytics",
    icon: <MdOutlineAnalytics />,
  },
  {
    id: 3,
    title: "Timesheets",
    icon: <MdOutlineAccessTime />,
  },
  {
    id: 4,
    title: "Todo",
    icon: <MdOutlineAssignment />,
  },
  {
    id: 5,
    title: "Report",
    icon: <MdOutlineDescription />,
  },
  {
    id: 6,
    title: "Settings",
    icon: <MdOutlineSettings />,
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">
        TASK<span>Y.</span>
      </div>

      <nav className="menu">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`menu-item ${item.active ? "active" : ""}`}
          >
            <span className="menu-icon">{item.icon}</span>
            <span>{item.title}</span>
          </div>
        ))}
      </nav>

      <div className="profile-card">
        <div className="avatar"></div>

        <div className="profile-info">
          <h4>Matrix Domain</h4>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;