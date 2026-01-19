import { useNavigate } from "react-router-dom";
import { logout } from "../auth/logout";
import React from 'react';
import { LogOut, ChevronRight } from 'lucide-react';


function log() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    const confirm1 = confirm("Are you sure you want to log out?");
    if (confirm1) {
      await logout();
      navigate("/");
    }

  };

  return (
    <div className="w-full px-4 py-6 border-white/5 mt-28 font-mono">
      <button
        onClick={handleLogout}
        className="group flex items-center justify-end w-full px-4 py-3 rounded-xl 
                   text-gray-400 hover:text-white hover:border-red-500/20
                   transition-all duration-300 ease-in-out border border-transparent hover:bg-red-500/10
                   "
      >
        {/* Left Side: Icon and Text */}
        <div className="flex items-center gap-3">
          <div className="relative overflow-hidden pl-1">
            {/* The LogOut icon slides slightly when hovered */}
            <LogOut size={18} className="transform group-hover:-translate-x-1 transition-transform duration-300" />
          </div>
          <span className="text-sm font-medium tracking-wide">Sign Out</span>
        </div>

        {/* Right Side: Animated Arrow */}
        <div className="relative flex items-center justify-center">
          <ChevronRight
            size={16}
            className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out"
          />
        </div>
      </button>
    </div>
  );
}

export default log;
