import { useState } from "react";
import request from "../Api/request";
import { useNavigate } from "react-router-dom";
function UserRegister() {
  const naviget = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const isStrongPassword = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isStrongPassword(formData.password)) {
      alert(
        " Weak password!\nPassword must have:\n- 8 characters\n- 1 uppercase letter\n- 1 lowercase letter\n- 1 number \n Input your password again.",
      );
      return;
    }

    try {
      const response = await request("/api/register", "POST", formData);
      if (response.message) {
        alert("You created account successfully.");
        naviget("/dashbord");
      }
      setFormData({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      console.log(error);
      alert("Register Failed");
    }
  };

  console.log(handleSubmit);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center items-center p-4">
      {/* form for register */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200"
      >
        <h1 className="text-4xl font-bold text-center mb-2 text-blue-600">
          Register
        </h1>
        <p className="text-center text-gray-600 text-sm mb-8">
          Create your account to get started
        </p>

        <div className="mb-5">
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Full Name
          </label>
          <input
            onChange={handleChange}
            value={formData.name}
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            className="w-full border border-gray-300 px-4 py-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />
        </div>

        <div className="mb-5">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Email Address
          </label>
          <input
            onChange={handleChange}
            value={formData.email}
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className="w-full border border-gray-300 px-4 py-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Password
          </label>
          <input
            onChange={handleChange}
            type="password"
            id="password"
            value={formData.password}
            name="password"
            placeholder="Create a strong password"
            className="w-full border border-gray-300 px-4 py-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300 transform hover:scale-105 shadow-md"
        >
          Create Account
        </button>

        <p className="text-center text-gray-600 text-sm mt-6">
          Already have an account?{" "}
          <a
            onClick={()=>naviget("/")}
            href="#"
            className="text-blue-600 font-semibold hover:text-blue-700 transition"
          >
            Back to login
          </a>
        </p>
      </form>
      {/* end form */}
    </div>
  );
}

export default UserRegister;
