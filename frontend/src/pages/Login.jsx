import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const { name, email, password, confirmPassword } = formData;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users") || "[]");

    if (isRegister) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      const existingUser = users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase()
      );

      if (existingUser) {
        setError("This email is already registered. Please login.");
        return;
      }

      const newUser = {
        name,
        email,
        password,
        role: "Project Manager",
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      login({
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      });

      navigate("/dashboard");

    } else {
      const existingUser = users.find(
        (user) =>
          user.email.toLowerCase() === email.toLowerCase() &&
          user.password === password
      );

      if (!existingUser) {
        setError("Invalid email or password. Please register first.");
        return;
      }

      login({
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role,
      });

      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center p-4">

      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-lg">

        <h1 className="text-5xl font-bold text-green-900 text-center mb-4">
          🌱 GreenTrack
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Environmental Project Management System
        </p>

        <h2 className="text-2xl font-semibold text-center text-green-900 mb-6">
          {isRegister ? "Create Your Account" : "Login to Your Account"}
        </h2>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <>
              <label className="block mb-2">Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </>
          )}

          <label className="block mb-2">Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          <label className="block mb-2">Password</label>

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
          />

          {isRegister && (
            <>
              <label className="block mb-2">Confirm Password</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
              />
            </>
          )}

          {error && (
            <p className="text-red-600 text-sm mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-green-800 text-white p-3 rounded-lg hover:bg-green-900 transition font-semibold"
          >
            {isRegister ? "Create Account" : "Login"}
          </button>

        </form>

        <div className="text-center mt-6">

          {isRegister ? (
            <p className="text-gray-600">
              Already have an account?{" "}
              <button
                onClick={() => {
                  setIsRegister(false);
                  setError("");
                }}
                className="text-green-800 font-bold hover:underline"
              >
                Login
              </button>
            </p>
          ) : (
            <p className="text-gray-600">
              New to GreenTrack?{" "}
              <button
                onClick={() => {
                  setIsRegister(true);
                  setError("");
                }}
                className="text-green-800 font-bold hover:underline"
              >
                Register here
              </button>
            </p>
          )}

        </div>

      </div>
    </div>
  );
}

export default Login;