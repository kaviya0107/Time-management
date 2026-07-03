import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import TimeTracker from "../components/TimeTracker/TimeTracker";
import StatCard from "../components/StatCard/StatCard";
import RecentActivity from "../components/RecentActivity/RecentActivity";
import Projects from "../components/Projects/Projects";
import Members from "../components/Members/Members";
import Todo from "../components/Todo/Todo";
import weeklyArrow from "../assets/weekly-arrow.svg";
import "./Dashboard.css";

import {
  FiClock,
  FiFolder,
  FiArrowUpRight,
} from "react-icons/fi";

function Dashboard() {
  return (
    <div className="dashboard">
      <Sidebar />

      <main className="main-content">
        <Navbar />

        <section className="top-section">
          <div className="heading">
            <h1>Today</h1>
            <p>Mon 22, 2021 | 10:00 AM</p>
          </div>

          <TimeTracker />
        </section>

        <section className="stats-grid">
          <StatCard
            title="Weekly Activity"
            value="0%"
            icon={<img src={weeklyArrow} alt="Weekly Activity" />}
          />

          <StatCard
            title="Worked This Week"
            value="40:00:05"
            icon={<FiClock />}
          />

          <StatCard
            title="Project Worked"
            value="02"
            icon={<FiFolder />}
          />
        </section>
        <section className="middle-grid">
          <RecentActivity />
          <Projects />
        </section>
        <section className="bottom-grid">
          <Members />
          <Todo />
        </section>
      </main>
    </div>
  );
}

export default Dashboard;