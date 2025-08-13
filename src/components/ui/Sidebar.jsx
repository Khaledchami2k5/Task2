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

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const navItems = [
    { icon: <FiHome />, label: "Home" },
    { icon: <FiPieChart />, label: "Dashboard" },
    { icon: <FiUsers />, label: "Team" },
    { icon: <FiMail />, label: "Messages" },
    { icon: <FiCalendar />, label: "Calendar" },
    { icon: <FiSettings />, label: "Settings" },
  ];

  return (
    <motion.div
      initial={{ width: 250 }}
      animate={{ width: isCollapsed ? 80 : 250 }}
      className="bg-gray-800 text-white h-screen fixed flex flex-col"
    >
      <div className="p-4 flex items-center justify-between">
        {!isCollapsed && <h1 className="text-xl font-bold">Dashboard</h1>}
        <button onClick={toggleSidebar} className="text-white">
          {isCollapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
        </button>
      </div>
      
      <nav className="flex-1 mt-6">
        <ul>
          {navItems.map((item, index) => (
            <motion.li 
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 hover:bg-gray-700 cursor-pointer rounded-md mx-2"
            >
              <a className="flex items-center space-x-3">
                <span className="text-xl">{item.icon}</span>
                {!isCollapsed && <span>{item.label}</span>}
              </a>
            </motion.li>
          ))}
        </ul>
      </nav>
    </motion.div>
  );
};

export default Sidebar;