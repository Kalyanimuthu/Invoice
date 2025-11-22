import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// Correct images
import logo from "../assets/VIS-LOGO.png";
import usericon from "../assets/user-icon.png";
import lockicon from "../assets/password_icon.png";
import loginillustration from "../assets/login-illustration.png";



export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/payslipform");
  };

  const [data, setData] = useState({ user: "", pass: "" });

  return (
    <div className="min-h-screen w-full bg-white grid grid-cols-1 md:grid-cols-2 font-fredoka">

      {/* LEFT SIDE */}
      <div className="flex flex-col justify-center items-center p-10">

        {/* Logo + Title */}
        <div className="flex items-center gap-3 mb-8">
          <img src={logo} alt="logo" className="w-20" />
          <div>
            <h1 className="text-3xl font-bold text-[#2D1E64]">VETRI IT SYSTEMS</h1>
            <p className="text-gray-600 -mt-1 text-sm">-Employee Payslip-</p>
          </div>
        </div>

        {/* Illustration */}
        <img
          src={loginillustration}
          className="w-4/5"
          alt="illustration"
        />
      </div>

      {/* RIGHT SIDE LOGIN CARD */}
      <div className="flex justify-center items-center bg-[#F2FBEF] p-6">

        <div className="w-[85%] md:w-[60%] p-8 rounded-xl">

          <h2 className="text-center text-2xl font-bold text-[#2D1E64] mb-6 leading-snug">
            Hello, Welcome Back! <br /> Login to continue
          </h2>

          {/* USERNAME */}
          <div className="mb-4">
            <div className="w-full bg-white px-5 py-3 rounded-full flex items-center shadow-sm border">
              <img 
                src={usericon} 
                alt="user-icon" 
                className="w-6 h-6 mr-3 opacity-60"
              />
              <input
                type="text"
                placeholder="Username / Email"
                className="w-full focus:outline-none text-gray-700"
                onChange={(e) => setData({ ...data, user: e.target.value })}
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <div className="w-full bg-white px-5 py-3 rounded-full flex items-center shadow-sm border">
              <img 
                src={lockicon}
                alt="lock-icon" 
                className="w-6 h-6 mr-3 opacity-60"
              />
              <input
                type="password"
                placeholder="Password"
                className="w-full focus:outline-none text-gray-700"
                onChange={(e) => setData({ ...data, pass: e.target.value })}
              />
            </div>
          </div>

          {/* REMEMBER ME + FORGOT PASSWORD */}
          <div className="flex justify-between text-sm mb-6">
            <label className="flex items-center gap-2 text-gray-700">
              <input type="checkbox" className="h-4 w-4" />
              Remember me
            </label>

            <button className="text-purple-700 font-semibold">
              Forget Password?
            </button>
          </div>

          {/* LOGIN BUTTON */}
          <button onClick={handleLogin} className="w-full bg-[#4A2CCB] text-white py-3 rounded-full text-lg font-semibold shadow hover:bg-[#3A21A0] duration-200">
            Login
          </button>

        </div>
      </div>
    </div>
  );
}
