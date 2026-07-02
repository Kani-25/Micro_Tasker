import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, setUser } = useContext(AuthContext);

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      <h1 className="text-2xl font-bold tracking-wide">
        MicroTasks
      </h1>

      <div className="space-x-6 text-lg flex items-center">

        <Link to="/" className="hover:text-gray-200">Home</Link>

        {user && (
          <>
            <Link to="/post" className="hover:text-gray-200">Post</Link>
            <Link to="/dashboard" className="hover:text-gray-200">Dashboard</Link>
          </>
        )}

        {!user ? (
          <Link to="/login" className="hover:text-gray-200">
            Login
          </Link>
        ) : (
          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;