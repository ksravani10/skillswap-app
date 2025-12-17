import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import AuthContext from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate(); // Hook for navigation

  // Common styles for the buttons
  const baseStyle = "px-4 py-1 rounded transition font-medium";
  const activeStyle = "bg-white text-blue-600 shadow-md";
  const inactiveStyle = "text-white hover:bg-blue-500";

  const handleLogout = () => {
    logout();      // 1. Clear user data
    navigate("/"); // 2. Redirect to Home Page immediately
  };

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link 
          to="/" 
          className="text-2xl font-bold hover:text-blue-100 transition"
        >
          SkillSwap ⏳
        </Link>
        
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="font-medium hidden sm:block">
                Welcome, {user.name}
              </span>
              <span className="bg-yellow-400 text-blue-900 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                Credits: {user.walletBalance}
              </span>
              
              {/* Post Service Button */}
              <Link 
                to="/add-service" 
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded transition text-sm font-bold shadow-sm"
              >
                + Post Service
              </Link>

              {/* Dashboard Button */}
              <Link 
                to="/dashboard" 
                className="bg-white text-blue-600 hover:bg-gray-100 px-4 py-1 rounded transition text-sm font-bold shadow-sm"
              >
                Dashboard
              </Link>

              {/* Logout Button with Redirect */}
              <button 
                onClick={handleLogout} 
                className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded transition text-sm font-bold shadow-sm"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-4">
              <NavLink 
                to="/login" 
                className={({ isActive }) => 
                  `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
                }
              >
                Login
              </NavLink>

              <NavLink 
                to="/register" 
                className={({ isActive }) => 
                  `${baseStyle} ${isActive ? activeStyle : inactiveStyle}`
                }
              >
                Register
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;