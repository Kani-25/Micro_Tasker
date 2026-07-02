import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { Navigate } from "react-router-dom";

function PostTask() {
  const { user } = useContext(AuthContext);

  const [task, setTask] = useState({
    title: "",
    description: "",
    location: "",
    budget: ""
  });

  // 🔒 Protect page
  if (!user) {
    return <Navigate to="/login" />;
  }

  const handleChange = (e) => {
    setTask({ ...task, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/tasks", {
        ...task,
        createdBy: user.id   // ✅ VERY IMPORTANT
      });

      alert("Task Added!");

      // 🔄 Reset form
      setTask({
        title: "",
        description: "",
        location: "",
        budget: ""
      });

    } catch (err) {
      console.log(err);
      alert("Error posting task");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Post a Task
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            className="w-full border p-2 rounded-lg"
            name="title"
            placeholder="Task Title"
            value={task.title}
            onChange={handleChange}
            required
          />

          <textarea
            className="w-full border p-2 rounded-lg"
            name="description"
            placeholder="Description"
            value={task.description}
            onChange={handleChange}
            required
          />

          <input
            className="w-full border p-2 rounded-lg"
            name="location"
            placeholder="Location"
            value={task.location}
            onChange={handleChange}
          />

          <input
            className="w-full border p-2 rounded-lg"
            type="number"
            name="budget"
            placeholder="Budget"
            value={task.budget}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
          >
            Post Task
          </button>

        </form>
      </div>
    </div>
  );
}

export default PostTask;