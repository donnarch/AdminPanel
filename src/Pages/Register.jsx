import { Link } from "react-router-dom";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#25252b] text-white">
      <div className="w-100 border-2 border-[#e46033] p-8 rounded-xl shadow-[0_0_25px_#e46033]">
        <h2 className="text-3xl font-bold text-center mb-6">Register</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-4 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 bg-transparent border-b-2 outline-none py-2 focus:border-[#e46033]"
        />

        <button className="w-full border-2 border-[#e46033] py-2 rounded-full hover:bg-[#e46033] transition">
          <Link to="/login"> Register</Link>
        </button>

        <p className="text-sm mt-4 text-center">
          Already have an account?
          <Link to="/login" className="text-[#e46033] ml-1 font-semibold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
