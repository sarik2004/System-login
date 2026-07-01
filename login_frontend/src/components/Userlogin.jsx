import React, { useState } from "react";
import request from "../Api/request";
import Dashbord from "./page/Dashbort";
import { useNavigate } from "react-router-dom";

export default function UserLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [forgetpassword, setForgetPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [otp, setOtp] = useState("");

  const [verifyOtpStep, setVerifyOtpStep] = useState(false);
  const [resetPassword, setResetPassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");

  // handle input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // handle submit
  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsSubmitting(true);

  //   try {
  //     const respones = await request("/api/login", "POST", formData);
  //     if (respones.message) {
  //       alert("Login Success");
  //       navigate("/dashboard");
  //     } else {
  //       alert("Invalid email or password");
  //     }
  //     console.log(respones);
  //   } catch (error) {
  //     alert("Login Failed");
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };


  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await request("/api/login", "POST", formData);

    console.log(response);

    if (response.token) {
      alert("Login Success");

      localStorage.setItem("token", response.token);

      navigate("/dashboard");
    } else {
      alert(response.message || "Invalid email or password");
    }

  } catch (error) {
    alert(error.response?.data?.message || "Login Failed");
  } finally {
    setIsSubmitting(false);
  }
};

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setIsSendingOtp(true);

    try {
      const respones = await request("/api/send-otp", "POST", {
        email,
      });
      if (respones.message) {
        alert("OTP Sent");
        setVerifyOtpStep(true);
      }
    } catch (error) {
      alert("Send OTP Failed");
    } finally {
      setIsSendingOtp(false);
    }
  };

  
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setIsVerifyingOtp(true);

    try {
      const response = await request("/api/verify-otp", "POST", {
        email,
        otp,
      });

      if (response.message) {
        alert("OTP Verified");
        setVerifyOtpStep(false);
        setResetPassword(true);
      }
    } catch (error) {
      alert(error.message || "Verify OTP Failed");
    } finally {
      setIsVerifyingOtp(false);
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    try {
      const response = await request("/api/reset-password", "POST", {
        email,
        otp,
        newPassword,
      });

      if (response.message) {
        alert("Password Changed");
        setForgetPassword(false);
        setVerifyOtpStep(false);
        setResetPassword(false);
        setNewPassword("");
        setOtp("");
      }
    } catch (error) {
      alert(error.message || "Reset Failed");
    }
  };

  const handleBackToLogin = () => {
    setForgetPassword(false);
    setVerifyOtpStep(false);
    setResetPassword(false);
    setEmail("");
    setOtp("");
    setNewPassword("");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.18),_transparent_45%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.2),_transparent_40%)]" />
      {!forgetpassword && (
        <form
          onSubmit={handleSubmit}
          className="relative w-full max-w-md rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 space-y-5"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white text-center">
            User Login
          </h2>
          <p className="text-center text-sm text-slate-200">
            Welcome back, please sign in to continue
          </p>
          <label
            htmlFor="login-email"
            className="block text-sm font-semibold tracking-wide text-slate-100"
          >
            Email
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
              @
            </span>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent focus:bg-white/15 transition"
            />
          </div>
          <label
            htmlFor="login-password"
            className="block text-sm font-semibold tracking-wide text-slate-100"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 px-4 py-3 pr-24 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent focus:bg-white/15 transition"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-white/10 transition"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-200">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 accent-cyan-400"
            />
            Remember me
          </label>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 font-semibold text-slate-950 hover:from-cyan-300 hover:to-blue-400 active:scale-[0.99] transition disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>

          <button
            type="button"
            onClick={() => setForgetPassword(true)}
            className="w-full rounded-xl border border-white/25 bg-white/5 py-3 font-medium text-white hover:bg-white/15 transition"
          >
            Forgot Password
          </button>
          <a
            onClick={() => navigate("/register")}
            className=" items-center justify-center flex cursor-pointer text-sky-300 hover:text-yellow-100"
          >
            Create new account
          </a>
        </form>
      )}
      {forgetpassword && !verifyOtpStep && !resetPassword && (
        <form
          onSubmit={handleSendOtp}
          className="relative w-full max-w-md rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 space-y-5"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white text-center">
            Send OTP
          </h2>
          <p className="text-center text-sm text-slate-200">
            Enter your email and we will send you a verification code
          </p>
          <label
            htmlFor="otp-email"
            className="block text-sm font-semibold tracking-wide text-slate-100"
          >
            Email
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
              @
            </span>
            <input
              id="otp-email"
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent focus:bg-white/15 transition"
            />
          </div>

          <button
            type="submit"
            disabled={isSendingOtp}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 font-semibold text-slate-950 hover:from-cyan-300 hover:to-blue-400 active:scale-[0.99] transition disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSendingOtp ? "Sending..." : "Send OTP"}
          </button>

          <button
            type="button"
            onClick={handleBackToLogin}
            className="w-full rounded-xl border border-white/25 bg-white/5 py-3 font-medium text-white hover:bg-white/15 transition"
          >
            Back to Login
          </button>
          <p className="text-center text-xs text-slate-300">
            OTP will be sent to your registered email
          </p>
        </form>
      )}
      {forgetpassword && verifyOtpStep && !resetPassword && (
        <form
          onSubmit={handleVerifyOtp}
          className="relative w-full max-w-md rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 space-y-5"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white text-center">
            Verify OTP
          </h2>
          <p className="text-center text-sm text-slate-200">
            Enter the OTP sent to your email
          </p>
          <label className="block text-sm font-semibold tracking-wide text-slate-100">
            Email
          </label>
          <input
            value={email}
            readOnly
            className="w-full rounded-xl border border-white/20 bg-white/5 text-slate-200 px-4 py-3"
          />
          <label className="block text-sm font-semibold tracking-wide text-slate-100">
            OTP Code
          </label>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent focus:bg-white/15 transition"
          />

          <button
            type="submit"
            disabled={isVerifyingOtp}
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 font-semibold text-slate-950 hover:from-cyan-300 hover:to-blue-400 active:scale-[0.99] transition disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isVerifyingOtp ? "Verifying..." : "Verify OTP"}
          </button>

          <button
            type="button"
            onClick={() => {
              setVerifyOtpStep(false);
              setOtp("");
            }}
            className="w-full rounded-xl border border-white/25 bg-white/5 py-3 font-medium text-white hover:bg-white/15 transition"
          >
            Back
          </button>
        </form>
      )}

      {resetPassword && (
        <form
          onSubmit={handleResetPassword}
          className="relative w-full max-w-md rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-2xl shadow-black/30 p-8 space-y-5"
        >
          <div className="mx-auto w-fit rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200">
            Verify & Update
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white text-center">
            Reset Password
          </h2>

          <p className="text-center text-sm text-slate-200">
            Enter the OTP and set your new password
          </p>

          <label className="block text-sm font-semibold tracking-wide text-slate-100">
            Email
          </label>
          <input
            value={email}
            readOnly
            className="w-full rounded-xl border border-white/20 bg-white/5 text-slate-200 px-4 py-3"
          />

          <label className="block text-sm font-semibold tracking-wide text-slate-100">
            OTP Code
          </label>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent focus:bg-white/15 transition"
          />

          <label className="block text-sm font-semibold tracking-wide text-slate-100">
            New Password
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border border-white/20 bg-white/10 text-white placeholder:text-slate-300 px-4 py-3 pr-20 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent focus:bg-white/15 transition"
            />

            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-white/10 transition"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 py-3 font-semibold text-slate-950 hover:from-cyan-300 hover:to-blue-400 active:scale-[0.99] transition"
          >
            Reset Password
          </button>

          <button
            type="button"
            onClick={handleBackToLogin}
            className="w-full rounded-xl border border-white/25 bg-white/5 py-3 font-medium text-white hover:bg-white/15 transition"
          >
            Back to Login
          </button>
        </form>
      )}
    </div>
  );
}
