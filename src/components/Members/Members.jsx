import "./Members.css";
import { FiMoreVertical } from "react-icons/fi";

const members = [
  {
    id: 1,
    name: "John Dekker",
    role: "Food Dashboard Design",
    today: "00:40:00",
    week: "08:42:00",
    avatar: "J",
  },
  {
    id: 2,
    name: "Rubik Sons",
    role: "Project Manager",
    today: "00:40:00",
    week: "06:42:00",
    avatar: "R",
  },
];

function Members() {
  return (
    <div className="members-card">
      <div className="members-header">
        <h3>Members</h3>
        <FiMoreVertical />
      </div>

      <div className="table-header">
        <span>Member Info</span>
        <span>Today</span>
        <span>This Week</span>
      </div>

      {members.map((member) => (
        <div className="member-row" key={member.id}>
          <div className="member-info">
            <div className="avatar">
              {member.avatar}
            </div>

            <div>
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          </div>

          <span>{member.today}</span>
          <span>{member.week}</span>
        </div>
      ))}
    </div>
  );
}

export default Members;