import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const showToast = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!isLogin) {
        // REGISTER
        if (!form.username) {
          return showToast("Username required");
        }

        if (form.password !== form.confirmPassword) {
          return showToast("Passwords do not match");
        }

        await axios.post(
          "http://localhost:5000/api/auth/register",
          {
            username: form.username,
            email: form.email,
            password: form.password,
          }
        );

        showToast("Registered! Please login.");
        setIsLogin(true);

        setForm({
          username: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

      } else {
        // LOGIN
        const res = await axios.post(
          "http://localhost:5000/api/auth/login",
          {
            email: form.email,
            password: form.password,
          }
        );

       setUser(res.data.user);
localStorage.setItem("user", JSON.stringify(res.data.user));
localStorage.setItem("token", res.data.token);

        showToast("Login successful!");

        setTimeout(() => {
          navigate("/dashboard");
        }, 1000);
      }

    } catch (err) {
      console.log(err);
      showToast(err.response?.data || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-300 via-blue-200 to-indigo-300">

      {/* Glass UI */}
      <div className="backdrop-blur-lg bg-white/30 border border-white/40 p-8 rounded-2xl shadow-2xl w-full max-w-md">

        {/* Toast */}
        {message && (
          <div className="mb-4 p-2 text-center text-sm bg-black text-white rounded-lg">
            {message}
          </div>
        )}

        {/* Toggle */}
        <div className="flex mb-6 rounded-lg overflow-hidden">
          <button
            className={`w-1/2 py-2 ${
              isLogin ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={`w-1/2 py-2 ${
              !isLogin ? "bg-green-500 text-white" : "bg-gray-200"
            }`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <h1 className="text-2xl font-bold text-center mb-4">
          {isLogin ? "Welcome Back 👋" : "Create Account 🚀"}
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          {!isLogin && (
            <input
              className="w-full border p-2 rounded-lg"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />
          )}

          <input
            className="w-full border p-2 rounded-lg"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              className="w-full border p-2 rounded-lg"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <span
              className="absolute right-3 top-2 cursor-pointer text-sm"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁
            </span>
          </div>

          {/* Confirm password */}
          {!isLogin && (
            <input
              className="w-full border p-2 rounded-lg"
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          )}

          <button
            className={`w-full py-2 rounded-lg text-white ${
              isLogin
                ? "bg-blue-500 hover:bg-blue-600"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {isLogin ? "Login" : "Register"}
          </button>

        </form>

        <p className="text-center mt-4 text-sm text-gray-700">
          {isLogin ? "New user?" : "Already have an account?"}{" "}
          <span
            className="text-blue-600 cursor-pointer font-semibold"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Register" : "Login"}
          </span>
        </p>

      </div>
    </div>
  );
}

export default Auth;