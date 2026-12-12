import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { loginUser, registerUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isRegister, setIsRegister] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "Staff",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const {
      name,
      email,
      password,
      confirmPassword,
      role,
    } = formData;

    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (isRegister) {
      if (!name.trim()) {
        setError("Please enter your name.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      if (!["Manager", "Staff"].includes(role)) {
        setError("Please select a valid role.");
        return;
      }
    }

    try {
      setLoading(true);

      if (isRegister) {
        await registerUser({
          name,
          email,
          password,
          role,
        });

        setSuccess("Registration successful! Please log in.");

        setIsRegister(false);

        setFormData({
          name: "",
          email,
          password: "",
          confirmPassword: "",
          role: "Staff",
        });

      } else {
        const response = await loginUser({
          email,
          password,
        });

        const userData = response.user;
        const token = response.token;

        if (!userData || !token) {
          throw new Error(
            "Login response is missing user details or token."
          );
        }

        login(userData, token);
        navigate("/dashboard");
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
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
              <label className="block mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
              />

              {/* Role Selection */}
              <label className="block mb-2">
                Select Your Role
              </label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-lg mb-4 bg-white focus:outline-none focus:ring-2 focus:ring-green-600"
              >
                <option value="Staff">Staff</option>
                <option value="Manager">Manager</option>
              </select>
            </>
          )}

          {error && (
            <p className="text-red-600 text-sm mb-4">
              {error}
            </p>
          )}

          {success && (
            <p className="text-green-700 text-sm mb-4">
              {success}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-800 text-white p-3 rounded-lg hover:bg-green-900 transition font-semibold disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isRegister
              ? "Create Account"
              : "Login"}
          </button>

        </form>

        <div className="text-center mt-6">

          {isRegister ? (
            <p className="text-gray-600">
              Already have an account?{" "}

              <button
                type="button"
                onClick={() => {
                  setIsRegister(false);
                  setError("");
                  setSuccess("");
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
                type="button"
                onClick={() => {
                  setIsRegister(true);
                  setError("");
                  setSuccess("");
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