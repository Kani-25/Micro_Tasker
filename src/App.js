import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext"; 
import Login from "./pages/Login";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostTask from "./pages/PostTask";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import Auth from "./pages/Auth";


function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/post" element={<PostTask />} />
              <Route path="/login" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/task/:id" element={<TaskDetails />} />
          
          </Routes>
        </Router>
      </TaskProvider>
    </AuthProvider>
  );
}

export default App;