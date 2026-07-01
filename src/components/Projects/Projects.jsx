import "./Projects.css";
import { FiMoreVertical } from "react-icons/fi";

const projects = [
  {
    id: 1,
    name: "Project One",
    time: "02:40:00",
    progress: 90,
  },
  {
    id: 2,
    name: "Project Two",
    time: "00:50:00",
    progress: 45,
  },
  {
    id: 3,
    name: "Project Three",
    time: "02:20:00",
    progress: 70,
  },
  {
    id: 4,
    name: "Project Four",
    time: "03:30:00",
    progress: 85,
  },
];

function Projects() {
  return (
    <div className="projects-card">
      <div className="projects-header">
        <h3>Projects</h3>
        <FiMoreVertical />
      </div>

      <div className="project-list">
        {projects.map((project) => (
          <div className="project-item" key={project.id}>
            <div className="project-top">
              <span>{project.name}</span>
              <span className="time">{project.time}</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <button className="view-btn">View All</button>
    </div>
  );
}

export default Projects;