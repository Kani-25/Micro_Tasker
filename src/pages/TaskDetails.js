import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function TaskDetails() {
  const { id } = useParams();
  const [task, setTask] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/tasks/${id}`)
      .then((res) => setTask(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!task) {
    return <h2 className="text-center mt-10">Loading...</h2>;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-2xl font-bold mb-2">
          {task.title}
        </h1>

        <p className="text-gray-600 mb-3">
          {task.description}
        </p>

        <p>📍 {task.location}</p>
        <p>💰 ₹ {task.budget}</p>

        <p className="mt-2 font-medium">
          Status: {task.status}
        </p>

      </div>
    </div>
  );
}

export default TaskDetails;