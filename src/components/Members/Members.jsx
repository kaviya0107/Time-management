import "./Members.css";
import { BsThreeDotsVertical } from "react-icons/bs";
import avatar from "../../assets/avatar.png";

const membersData = [
  {
    id: 1,
    name: "John Ekeler",
    project: "Food Dashboard Design",
    task: "Creating UI and Research",
    todayTime: "00:40:00",
    weekTime: "08:40:00",
    avatar,
  },
  {
    id: 2,
    name: "Rubik Sans",
    project: "Project Name",
    task: "Creating UI and Research",
    todayTime: "00:40:00",
    weekTime: "08:40:00",
    avatar,
  },
];

function Members() {
  return (
    <div className="members-card">
      <div className="members-header">
        <h3>Members</h3>

        <button className="more-options-btn">
          <BsThreeDotsVertical />
        </button>
      </div>

      <div className="members-table-labels">
        <span className="label-info">Member Info</span>

        <div className="label-metrics">
          <span>Today</span>
          <span>This Week</span>
        </div>
      </div>
      <div className="members-list-wrapper">
        {membersData.map((member) => (
          <div className="member-row-card" key={member.id}>
            {/* Left Side */}
            <div className="member-profile-section">
              <div className="avatar-container">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="user-avatar"
                />
                <span className="online-indicator"></span>
              </div>

              <div className="member-meta-text">
                <h4>{member.name}</h4>
                <h5>{member.project}</h5>
                <p>{member.task}</p>
              </div>
            </div>
            <div className="member-time-metrics">
              <div className="time-badge color-amber">
                {member.todayTime}
              </div>

              <div className="time-badge color-orange">
                {member.weekTime}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Members;