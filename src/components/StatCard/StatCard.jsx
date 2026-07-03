import "./StatCard.css";
import { BsThreeDots } from "react-icons/bs";

function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <h3>{title}</h3>

        <div className="more-btn">
          <BsThreeDots />
        </div>
      </div>

      <div className="stat-body">
        <h1>{value}</h1>

        <div className="icon-box">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;