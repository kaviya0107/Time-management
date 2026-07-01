import "./RecentActivity.css";

import img1 from "../../assets/activity1.png";
import img2 from "../../assets/activity2.png";
import img3 from "../../assets/activity3.png";
import img4 from "../../assets/activity4.png";
import img5 from "../../assets/activity5.png";
import img6 from "../../assets/activity6.png";

import { FiMoreVertical } from "react-icons/fi";

const images = [
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
];

function RecentActivity() {
  return (
    <div className="recent-card">

      <div className="recent-header">

        <h3>Recent Activity</h3>

        <FiMoreVertical />

      </div>

      <div className="view-all">
        View All
      </div>

      <div className="activity-grid">
        {images.map((image, index) => (
          <img
            key={index}
            src={image}
            alt="activity"
          />
        ))}
      </div>

    </div>
  );
}

export default RecentActivity;