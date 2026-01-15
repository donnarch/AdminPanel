import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  const [active, setActive] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#25252b] text-white">
      <div
        className={`relative w-160 h-115 border-2 border-[#e46033] shadow-[0_0_25px_#e46033] overflow-hidden transition-all duration-700`}
      >
        {/* SHAPE RIGHT */}
        <div
          className={`absolute -right-62.5p-top-25[600px] h-150gradient-to-br from-[#25252b] to-[#e46033] rounded-full transition-all duration-1000 ${
            active ? "-translate-x-50" : ""
          }`}
        />

        {/* LOGIN */}
        <div
          className={`absolute left-0 top-0 w-1/2 h-full flex flex-col justify-center px-10 transition-all duration-700 ${
            active ? "-translate-x-full opacity-0" : "opacity-100"
          }`}
        >
          <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

          <input
            type="text"
            placeholder="Username"
            className="mb-4 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
          />

          <input
            type="password"
            placeholder="Password"
            className="mb-6 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
          />

          <button className="border-2 border-[#e46033] py-2 rounded-full hover:bg-[#e46033] transition cursor-pointer">
            <Link to="/Register">Login</Link>
          </button>

          <p className="text-sm mt-4 text-center">
            Don’t have an account?
            <button
              onClick={() => setActive(true)}
              className="text-[#e46033] ml-1 font-semibold cursor-pointer"
            >
              {" "}
              sign up
            </button>
          </p>
        </div>
        {/* REGISTER */}
        <div
          className={`absolute right-0 top-0 w-1/2 h-full flex flex-col justify-center px-10 transition-all duration-700 ${
            active ? "opacity-100" : "translate-x-full opacity-0"
          }`}
        >
          <h2 className="text-3xl font-bold text-center mb-6">Register</h2>

          <input
            type="text"
            placeholder="Username"
            className="mb-4 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
          />

          <input
            type="email"
            placeholder="Email"
            className="mb-4 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
          />

          <input
            type="password"
            placeholder="Password"
            className="mb-6 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
          />

          <button className="border-2 border-[#e46033] py-2 rounded-full hover:bg-[#e46033] transition">
            Register
          </button>

          <p className="text-sm mt-4 text-center">
            Already have an account?
            <button
              onClick={() => setActive(false)}
              className="text-[#e46033] ml-1 font-semibold"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
