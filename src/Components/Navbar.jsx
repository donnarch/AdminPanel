import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full h-16 bg-[#25252b] border-b border-[#e46033] flex items-center justify-between px-10 text-white">
      {/* LOGO */}
      <div className="flex items-center gap-3 cursor-pointer">
        <div className="w-10 h-10 rounded-full border-2 border-[#e46033] shadow-[0_0_12px_#e46033] overflow-hidden flex items-center justify-center hover:scale-105 transition">
          <img
            src="/images.png"
            alt="Admin Logo"
            className="w-6 h-6 object-contain"
          />
        </div>

        <span className="font-bold text-lg tracking-wide">
          Admin <span className="text-[#e46033]">Panel</span>
        </span>
      </div>

      {/* LINKS */}
      <div className="flex gap-6 font-medium">
        <Link
          to="/login"
          className="relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#e46033] hover:after:w-full after:transition-all"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-[#e46033] hover:after:w-full after:transition-all"
        >
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
