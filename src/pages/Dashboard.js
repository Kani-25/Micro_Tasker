import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const { user } = useContext(AuthContext);

  // ✅ Only ONE useEffect
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ✅ After hooks
  if (!user) {
    return <h2>Please login first</h2>;
  }

 const myPosted = tasks.filter(t => t.createdBy === user.id);
const myAccepted = tasks.filter(t => t.acceptedBy === user.id);

  const TaskCard = ({ task, color }) => (
    <div className={`p-4 rounded-xl shadow-md bg-white border-l-4 ${color}`}>
      <h3 className="font-semibold text-lg">{task.title}</h3>
      <p className="text-gray-600 text-sm">{task.description}</p>
      <p className="text-xs mt-1 text-gray-400">
        Status: {task.status || "Open"}
      </p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        My Dashboard
      </h1>

      {/* Posted Tasks */}
      <section className="mb-10">
        <h2 className="text-xl font-semibold text-green-600 mb-4">
          🟢 Posted Tasks
        </h2>

        <div className="grid gap-4">
          {myPosted.length === 0 ? (
            <p className="text-gray-500">No posted tasks</p>
          ) : (
            myPosted.map((task, i) => (
              <TaskCard key={i} task={task} color="border-green-500" />
            ))
          )}
        </div>
      </section>

      {/* Accepted Tasks */}
      <section>
        <h2 className="text-xl font-semibold text-blue-600 mb-4">
          🔵 Accepted Tasks
        </h2>

        <div className="grid gap-4">
          {myAccepted.length === 0 ? (
            <p className="text-gray-500">No accepted tasks</p>
          ) : (
            myAccepted.map((task, i) => (
              <TaskCard key={i} task={task} color="border-blue-500" />
            ))
          )}
        </div>
      </section>

    </div>
  );
}

export default Dashboard;