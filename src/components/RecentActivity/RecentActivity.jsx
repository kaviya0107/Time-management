import "./RecentActivity.css";
import { BsThreeDotsVertical } from "react-icons/bs";
import activity1 from "../../assets/activity1.png";
import activity2 from "../../assets/activity2.png";
import activity3 from "../../assets/activity3.png";
import activity4 from "../../assets/activity4.png";
import activity5 from "../../assets/activity5.png";

import userAvatar from "../../assets/avatar.png";

function RecentActivity() {
  const activityScreenshots = [
    activity1,
    activity2,
    activity3,
    activity4,
    activity5,
  ];

  return (
    <div className="recent-activity-card">
      {/* Header */}
      <div className="activity-header">
        <h3>Recent Activity</h3>

        <button className="more-btn">
          <BsThreeDotsVertical />
        </button>
      </div>

  
      <div className="activity-user-row">
        <div className="activity-user-profile">
          <div className="avatar-wrapper">
            <img
              src={userAvatar}
              alt="Rubik Sans"
              className="activity-avatar"
            />
            <span className="status-dot"></span>
          </div>

          <div className="activity-user-details">
            <h4>Rubik Sans</h4>
          </div>
        </div>

        <button className="view-all-btn">View All</button>
      </div>

      <div className="activity-screenshot-grid">
        {activityScreenshots.map((imgSrc, index) => (
          <div
            key={index}
            className={`screenshot-wrapper ${
              index >= 3 ? "bottom-image" : ""
            }`}
          >
            <img
              src={imgSrc}
              alt={`Activity ${index + 1}`}
              className="activity-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;