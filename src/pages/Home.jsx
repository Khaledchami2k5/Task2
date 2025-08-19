import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiBarChart2, FiUsers, FiSettings, FiMessageSquare, FiCalendar } from "react-icons/fi";

const Home = () => {
  const features = [
    {
      icon: <FiBarChart2 className="w-8 h-8" />,
      title: "Analytics Dashboard",
      description: "Explore your data with interactive charts and visualizations."
    },
    {
      icon: <FiUsers className="w-8 h-8" />,
      title: "Team Management",
      description: "Manage your team members and their permissions easily."
    },
    {
      icon: <FiMessageSquare className="w-8 h-8" />,
      title: "Messaging System",
      description: "Communicate with your team through our built-in messaging."
    },
    {
      icon: <FiCalendar className="w-8 h-8" />,
      title: "Event Calendar",
      description: "Schedule and keep track of important events and deadlines."
    },
    {
      icon: <FiSettings className="w-8 h-8" />,
      title: "Customizable Settings",
      description: "Tailor the dashboard to your specific needs and preferences."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center py-12 md:py-20">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold text-gray-800 mb-6"
          >
            Dashboard Task
          </motion.h1>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto"
          >
            A modern React dashboard UI with sidebar navigation and splash screen.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Link
              to="/dashboard"
              className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-md hover:shadow-lg"
            >
              Explore Dashboard <FiArrowRight className="ml-2" />
            </Link>
          </motion.div>
        </div>

        {/* Features Grid */}
        <div className="py-12">
          <motion.h2 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-3xl font-bold text-center text-gray-800 mb-12"
          >
            Features
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all"
              >
                <div className="text-indigo-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="bg-indigo-600 text-white rounded-xl p-8 mb-12 text-center"
        >
          <h2 className="text-2xl font-bold mb-4">About This Project</h2>
          <p className="mb-6">
            This dashboard UI is built with React, Vite, Tailwind CSS, and Framer Motion for animations.
            It includes a splash screen, responsive sidebar navigation, and multiple pages with sample content.
          </p>
          <p>Navigate using the sidebar to explore all the features.</p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Home;