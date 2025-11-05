import { Link } from "react-router-dom";
import { UseAuth } from "../context/AuthContext";
import { useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { useEffect } from "react";

function NavBar() {
  const { isAuthenticated, logout, user } = UseAuth();
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }, [isOpen])
  useEffect(() => {
    const handleSize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    }
    window.addEventListener("resize", handleSize)
  
    return () => {
      window.removeEventListener("resize", handleSize)
    }
  }, [])
  

  return (
    <nav className="bg-zinc-700 my-3 flex justify-between items-center p-4 rounded-lg">
      <Link to={isAuthenticated ? "/tasks" : "/"}>
        <h1 className="text-2xl font-bold">Task Manager</h1>
      </Link>
      <ul className="flex gap-x-2">
        {isAuthenticated ? (
          <>
            <li>Bienvenido {user.username}</li>
            {!isOpen && (
              <div className="cursor-pointer md:hidden" onClick={toggleMenu}>
                <MenuIcon />
              </div>
            )}
            {isOpen && (
              <div
                className="cursor-pointer md:hidden z-20"
                onClick={toggleMenu}
              >
                <XIcon />
              </div>
            )}
            {isOpen ? (
              <div className="bg-zinc-600 overflow-y-hidden fixed z-10 top-0 left-0 w-screen min-h-screen flex flex-col space-y-0 text-center justify-center items-center gap-10 duration-300 ease-in">
                <li>
                  <Link
                    to="/tasks"
                    className=" text-white px-4 py-1 rounded-sm hover:bg-indigo-600 md:hidden"
                  >
                    Task List
                  </Link>
                </li>
                <li>
                  <Link
                    to="/add-task"
                    className=" text-white px-4 py-1 rounded-sm hover:bg-indigo-600 md:hidden"
                  >
                    Add task
                  </Link>
                </li>
                {isAuthenticated ? (
                  <>
                    <li>
                      <Link
                        to="/profile"
                        className="bg-indigo-500 text-white px-4 py-1 rounded-sm hover:bg-indigo-600 transition duration-300 md:hidden"
                      >
                        Profile
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/"
                        onClick={() => logout()}
                        className="bg-red-500 text-white px-4 py-1 rounded-sm hover:bg-red-600 md:hidden"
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
                        className="bg-indigo-500 text-white px-4 py-1 rounded-sm hover:bg-indigo-700 transition duration-300 md:hidden"
                      >
                        Login
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/register"
                        className="bg-indigo-500 text-white px-4 py-1 rounded-sm hover:bg-indigo-700 transition duration-300 md:hidden"
                      >
                        Register
                      </Link>
                    </li>
                  </>
                )}
              </div>
            ) : (
              <div></div>
            )}
            <div className="flex-row space-y-0 md:space-x-8 text-center hidden md:flex">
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
            </div>
          </>
        ) : (
          <div className=" flex flex-col gap-2 md:flex-row">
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
          </div>
        )}
      </ul>
    </nav>
  );
}

export default NavBar;
