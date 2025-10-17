import { useForm } from "react-hook-form";
import { useTasks } from "../context/TaskContext";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";

function TaskFormPage() {
  const { register, handleSubmit, setValue } = useForm();
  const { createTask, getTask, updateTask } = useTasks();
  const navigate = useNavigate();
  const params = useParams();

  useEffect(() => {
    async function loadTask() {
      if (params.id) {
        const task = await getTask(params.id);
        console.log(task);
        setValue("title", task.title);
        setValue("description", task.description);
      }
    }
    loadTask();
  }, []);
  const onSubmit = handleSubmit((data) => {
    if (params.id) {
      updateTask(params.id, data);
    } else {
      createTask(data);
      
    }
    navigate("/tasks");
  });

  return (
    <div className="bg-zinc-800 p-10 rounded-md max-w-md mx-auto">
      <label htmlFor="title" className="text-2xl font-bold">Title</label>
      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Title"
          {...register("title")}
          className="w-full bg-zinc-600 px-4 py-2 rounded-md my-2"
          autoFocus
        />
        <label htmlFor="title" className="text-2xl font-bold">Description</label>
        <textarea
          rows="3"
          placeholder="Description"
          {...register("description")}
          className="w-full bg-zinc-600 px-4 py-2 rounded-md my-2"
        ></textarea>
        <button type="submit" className="bg-green-600 rounded-md px-4 py-2">
          Save
        </button>
      </form>
    </div>
  );
}

export default TaskFormPage;