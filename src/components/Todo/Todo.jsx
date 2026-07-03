import "./Todo.css";
import { BsThreeDots } from "react-icons/bs";
import { MdFolderOpen } from "react-icons/md";

const todoItems = [
  {
    id: 1,
    taskName: "Creating Wireframe",
    timeAllocated: "00:40:00",
    progress: 80,
  },
  {
    id: 2,
    taskName: "Research Development",
    timeAllocated: "00:20:00",
    progress: 65,
  },
];

function Todo() {
  return (
    <div className="todo-card">
      <div className="todo-header">
        <h3>To Do</h3>
        <button className="todo-more-btn">
          <BsThreeDots />
        </button>
      </div>

      <div className="todo-table-labels">
        <span className="label-todo">To Dos</span>
        <span className="label-time">Time</span>
      </div>

      <div className="todo-list">
        {todoItems.map((item) => (
          <div className="todo-item-row" key={item.id}>
            <div className="todo-left-block">
              <div className="todo-folder-icon">
                <MdFolderOpen />
              </div>
              <span className="todo-task-title">{item.taskName}</span>
            </div>

            <div className="todo-time-badge">
              {item.timeAllocated}
            </div>

            <div className="todo-progress-wrapper">
              <div className="todo-progress-bar">
                <div
                  className="todo-progress-fill"
                  style={{ width: `${item.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="todo-footer">
        <button className="view-reports-btn">View Reports</button>
      </div>
    </div>
  );
}

export default Todo;