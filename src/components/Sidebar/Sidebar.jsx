import "./Sidebar.css";

import dashboardIcon from "../../assets/dashboard.png";
import analyticIcon from "../../assets/analytic.png";
import timesheetIcon from "../../assets/Time-schedule.png";
import todoIcon from "../../assets/todo.png";
import reportIcon from "../../assets/report.png";
import settingIcon from "../../assets/setting.png";

const menuItems = [
  {
    icon: dashboardIcon,
    label: "Dashboard",
    active: true,
  },
  {
    icon: analyticIcon,
    label: "Analytic",
  },
  {
    icon: timesheetIcon,
    label: "Timesheets",
  },
  {
    icon: todoIcon,
    label: "Todo",
  },
  {
    icon: reportIcon,
    label: "Report",
  },
  {
    icon: settingIcon,
    label: "Settings",
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top-section">
        <div className="logo">
          TASK<span className="logo-accent">Y.</span>
        </div>

        <nav className="menu">
          {menuItems.map((item) => (
            <div
              key={item.label}
              className={`menu-item ${item.active ? "active" : ""}`}
            >
              <img
                src={item.icon}
                alt={item.label}
                className="menu-icon"
              />

              <span className="menu-text">{item.label}</span>
            </div>
          ))}
        </nav>
      </div>

      <div className="workspace-card">
        <div className="workspace-left">
          <div className="workspace-text">
            <span className="workspace-label">Workspace</span>
            <h4 className="workspace-name">Matrix Domain</h4>
          </div>
        </div>

        <div className="workspace-arrow-box">
          <svg
            className="workspace-arrow"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;