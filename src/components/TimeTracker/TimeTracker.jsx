import "./TimeTracker.css";
import { MdPlayArrow } from "react-icons/md";

function TimeTracker() {
  return (
    <div className="time-tracker">
      <div className="tracker-info">
        <p>Start time tracker</p>
      </div>

      <button className="play-btn">
        <MdPlayArrow />
      </button>
    </div>
  );
}

export default TimeTracker;