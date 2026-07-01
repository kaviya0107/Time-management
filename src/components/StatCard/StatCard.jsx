import "./StatCard.css";
import { FiMoreVertical } from "react-icons/fi";

function StatCard({ title, value, icon }) {
  return (
    <div className="stat-card">
      <div className="card-top">
        <h4>{title}</h4>

        <FiMoreVertical />
      </div>

      <div className="card-bottom">
        <div>
          <h2>{value}</h2>
        </div>

        <div className="icon-box">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default StatCard;