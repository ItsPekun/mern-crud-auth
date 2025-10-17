import { useForm } from "react-hook-form";
import { UseAuth } from "../context/AuthContext";
import { Link , useNavigate} from "react-router-dom";
import { useEffect } from "react";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signin, errors: loginErrors, isAuthenticated } = UseAuth();
  const navigate = useNavigate();
  const onSubmit = handleSubmit((data) => {
    signin(data);
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks");
  }, [isAuthenticated])

  return (
    <div className="flex h-screen items-center justify-center bg-zinc-800 p-10 rounded-md">
      <div className="max-w-md bg-zinc-700 p-10 rounded-md text-white ">
        {loginErrors.map((error, i) => (
          <div key={i} className="text-red-500">
            {error}
          </div>
        ))}
        <h1 className="font-bold text-2xl">Login</h1>
        <form onSubmit={onSubmit}>
          <input
            type="email"
            {...register("email", { required: true })}
            className="w-full bg-zinc-600  px-4 py-2 rounded-md my-2"
            placeholder="Email"
          />
          {errors.email && (
            <div className="text-red-500">Email is required</div>
          )}

          <input
            type="password"
            {...register("password", { required: true })}
            className="w-full bg-zinc-600 px-4 py-2 rounded-md my-2"
            placeholder="Password"
          />

          {errors.password && (
            <div className="text-red-500">Password is required</div>
          )}
          <button type="submit" className="bg-green-600 px-4 py-2 rounded-md hover:bg-green-700 transition duration-200">
            Login
          </button>
        </form>
        <p className="flex gap-x-2 justify-between">
          Don't have an account?{" "}
          <Link to="/register" className="text-blue-500">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
