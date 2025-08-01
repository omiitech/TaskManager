export default function TaskItem({ task, toggleTask, deleteTask }) {
    return (
      <li className="flex justify-between items-center p-2 bg-white rounded shadow">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id, !task.completed)}
          />
          <span className={task.completed ? "line-through text-gray-500" : ""}>
            {task.title}
          </span>
        </label>
        <button
          onClick={() => deleteTask(task.id)}
          className="text-red-500 hover:text-red-700"
        >
          ❌
        </button>
      </li>
    );
  }
  