import { Link } from "react-router-dom";
import { UseAuth } from "../context/AuthContext";

function NavBar() {
  const { isAuthenticated, logout, user } = UseAuth();

  return (
    <nav className="bg-zinc-700 my-3 flex justify-between items-center p-4 rounded-lg">
      <Link to={isAuthenticated ? "/tasks" : "/"}>
        <h1 className="text-2xl font-bold">Task Manager</h1>
      </Link>
      <ul className="flex gap-x-2">
        {isAuthenticated ? (
          <>
            <li>Welcome {user.username}</li>
            <li>
              <Link
                to="/tasks"
                className=" text-white px-4 py-1 rounded-sm hover:bg-indigo-600"
              >
                Task List
              </Link>
            </li>
            <li>
              <Link
                to="/add-task"
                className=" text-white px-4 py-1 rounded-sm hover:bg-indigo-600"
              >
                Add task
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="bg-indigo-500 text-white px-4 py-1 rounded-sm hover:bg-indigo-600 transition duration-300"
              >
                Profile
              </Link>
            </li>
            <li>
              <Link
                to="/"
                onClick={() => logout()}
                className="bg-red-500 text-white px-4 py-1 rounded-sm hover:bg-red-600"
              >
                Logout
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <Link
                to="/login"
                className="bg-indigo-500 text-white px-4 py-1 rounded-sm hover:bg-indigo-700 transition duration-300"
              >
                Login
              </Link>
            </li>
            <li>
              <Link
                to="/register"
                className="bg-indigo-500 text-white px-4 py-1 rounded-sm hover:bg-indigo-700 transition duration-300"
              >
                Register
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default NavBar;
