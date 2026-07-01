import "./TimeTracker.css";
import { FiPlay } from "react-icons/fi";

function TimeTracker() {
  return (
    <div className="tracker-card">
      <div className="tracker-text">
        <h3>Start Time Tracker</h3>
      </div>

      <button className="play-btn">
        <FiPlay />
      </button>
    </div>
  );
}

export default TimeTracker;