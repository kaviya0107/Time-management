import "./Projects.css";
import { BsThreeDots } from "react-icons/bs";
import { MdFolderOpen } from "react-icons/md";

const projects = [
  {
    id: 1,
    name: "Project one",
    time: "00:40:00",
    progress: 80,
  },
  {
    id: 2,
    name: "Project Two",
    time: "00:10:00",
    progress: 40,
  },
  {
    id: 3,
    name: "Project Three",
    time: "00:20:00",
    progress: 65,
  },
  {
    id: 4,
    name: "Project Four",
    time: "00:30:00",
    progress: 50,
  },
];

function Projects() {
  return (
    <div className="projects">
      <div className="projects-header">
        <h3>Projects</h3>
        <button className="projects-more-btn">
          <BsThreeDots />
        </button>
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-item" key={project.id}>
            <div className="project-left">
              <div className="folder-icon">
                <MdFolderOpen />
              </div>
              <span className="project-name">{project.name}</span>
            </div>

            <div className="project-time-box">
              {project.time}
            </div>

            <div className="project-progress-container">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="projects-footer">
        <button className="view-all-btn">View All</button>
      </div>
    </div>
  );
}

export default Projects;