import { motion } from "framer-motion";
import { useState } from "react";
import { 
  FiHome, 
  FiPieChart, 
  FiUsers, 
  FiSettings, 
  FiMail, 
  FiCalendar,
  FiChevronLeft,
  FiChevronRight
} from "react-icons/fi";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const location = useLocation();

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const navItems = [
    { icon: <FiHome />, label: "Home", path: "/" },
    { icon: <FiPieChart />, label: "Dashboard", path: "/dashboard" },
    { icon: <FiUsers />, label: "Team", path: "/team" },
    { icon: <FiMail />, label: "Messages", path: "/messages" },
    { icon: <FiCalendar />, label: "Calendar", path: "/calendar" },
    { icon: <FiSettings />, label: "Settings", path: "/settings" },
  ];

  return (
    <motion.div
      initial={{ width: 250 }}
      animate={{ width: isCollapsed ? 80 : 250 }}
      className="bg-gray-800 text-white h-screen fixed flex flex-col z-40"
    >
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && <h1 className="text-xl font-bold">Dashboard Task</h1>}
        <button onClick={toggleSidebar} className="text-white p-1 rounded hover:bg-gray-700">
          {isCollapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
        </button>
      </div>
      
      <nav className="flex-1 mt-6">
        <ul>
          {navItems.map((item, index) => (
            <motion.li 
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`p-3 mx-2 rounded-md transition-colors ${
                location.pathname === item.path 
                  ? 'bg-indigo-600 text-white' 
                  : 'hover:bg-gray-700'
              }`}
            >
              <Link to={item.path} className="flex items-center space-x-3">
                <span className="text-xl">{item.icon}</span>
                {!isCollapsed && <span>{item.label}</span>}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
    </motion.div>
  );
};

export default Sidebar;