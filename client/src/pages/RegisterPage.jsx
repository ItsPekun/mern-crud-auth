import { useForm } from "react-hook-form";
import { UseAuth } from "../context/AuthContext";
import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

function RegisterPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { signup, isAuthenticated, errors: registerErrors } = UseAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks");
  }, [isAuthenticated]);

  const onSubmit = handleSubmit(async (data) => {
    signup(data);
  });

  useEffect(() => {
    if (isAuthenticated) navigate("/tasks");
  }, [isAuthenticated])
  
  return (
    <div className="max-w-md items-center justify-center bg-zinc-800 p-10 rounded-md">
      {registerErrors.map((err, i) => (
        <div key={i} className="text-red-500">
          {err}
        </div>
      ))}

      <form onSubmit={onSubmit}>
        <input
          type="text"
          {...register("username", { required: true })}
          className="w-full bg-zinc-600  px-4 py-2 rounded-md my-2"
          placeholder="Username"
        />
        {errors.username && (
          <span className="text-red-500">Username is required</span>
        )}
        <input
          type="email"
          {...register("email", { required: true })}
          className="w-full bg-zinc-600  px-4 py-2 rounded-md my-2"
          placeholder="Email"
        />
        {errors.email && (
          <span className="text-red-500">Email is required</span>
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
          Register
        </button>
      </form>
      <p className="flex gap-x-2 justify-between">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-500">
                  Sign In
                </Link>
              </p>
    </div>
  );
}

export default RegisterPage;
