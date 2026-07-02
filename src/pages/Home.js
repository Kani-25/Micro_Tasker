import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Home() {
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext);

  const fetchTasks = () => {
    axios
      .get("http://localhost:5000/api/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAccept = async (id) => {
    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/tasks/${id}`, {
        acceptedBy: user.id,
      });

      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-8">

      <h1 className="text-4xl font-bold mb-8 text-center">
        Available Tasks
      </h1>

      {tasks.length === 0 ? (
        <p className="text-center text-gray-500">
          No tasks available
        </p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {tasks.map((task) => (
            <div
              key={task._id}   // ✅ FIXED
              className="backdrop-blur-lg bg-white/70 p-6 rounded-2xl shadow-lg hover:scale-105 transition"
            >

              <h2 className="text-xl font-semibold mb-2">
                {task.title}
              </h2>

              <p className="text-gray-600">
                {task.description}
              </p>

              <div className="mt-3 text-sm text-gray-500 space-y-1">
                <p>📍 {task.location}</p>
                <p>💰 ₹ {task.budget}</p>
                <p>Status: {task.status}</p>
              </div>

              {task.status === "Open" && (
                <button
                  onClick={() => handleAccept(task._id)}  // ✅ FIXED
                  className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Accept Task
                </button>
              )}

              <Link
                to={`/task/${task._id}`}  // ✅ FIXED
                className="block mt-3 text-blue-700 text-sm hover:underline"
              >
                View Details →
              </Link>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default Home;