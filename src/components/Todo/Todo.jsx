import "./Todo.css";
import { FiMoreVertical } from "react-icons/fi";

const todos = [
  {
    id: 1,
    title: "Creating Wireframe",
    time: "02:40:00",
    progress: 75,
  },
  {
    id: 2,
    title: "Research Development",
    time: "00:50:00",
    progress: 45,
  },
];

function Todo() {
  return (
    <div className="todo-card">
      <div className="todo-header">
        <h3>To Do</h3>
        <FiMoreVertical />
      </div>

      <div className="todo-list">
        {todos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <div className="todo-top">
              <span>{todo.title}</span>
              <span className="todo-time">{todo.time}</span>
            </div>

            <div className="todo-progress">
              <div
                className="todo-progress-fill"
                style={{ width: `${todo.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <button className="todo-btn">
        View Reports
      </button>
    </div>
  );
}

export default Todo;