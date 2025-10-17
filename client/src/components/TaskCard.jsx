import { useTasks } from "../context/TaskContext";
import { Link } from "react-router-dom";

function TaskCard({ task }) {

  const { deleteTask } = useTasks();
  return (
    <div className="bg-zinc-800 p-4 max-w-md w-full rounded-md my-2">
      <h1 className="text-2xl font-bold">{task.title}</h1>
      <div className="flex justify-end">
        <Link to={`/task/${task._id}`} className="bg-green-600 px-2 py-1 rounded-sm mr-2 hover:bg-green-700 transition">
          Edit
        </Link>
        <button
          className="bg-red-600 px-2 py-1 rounded-sm hover:bg-red-700"
          onClick={() => deleteTask(task._id)}
        >
          Delete
        </button>
      </div>
      <p className="text-slate-300">{task.description}</p>
      <p>{new Date(task.date).toLocaleDateString()}</p>
    </div>
  );
}

export default TaskCard;
