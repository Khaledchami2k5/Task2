import { motion } from "framer-motion";
import StatCard from "../components/ui/StatCard";

const Dashboard = () => {
  const stats = [
    { title: "Total Users", value: "1,234", change: "+12%", isPositive: true },
    { title: "Revenue", value: "$11,598", change: "+5%", isPositive: true },
    { title: "Tasks", value: "56", change: "-3%", isPositive: false },
    { title: "Performance", value: "78%", change: "+2%", isPositive: true },
  ];

  const recentActivities = [
    { id: 1, user: "KayC", action: "Zhe2et Tasks Pls tell me this is good", time: "1 min ago" },
    { id: 2, user: "KayC", action: "Completed task", time: "2 mins ago" },
    { id: 3, user: "Super Leader", action: "Created new task", time: "5 days ago" },
    { id: 4, user: "SnakeEyes", action: "Removed useless Team Member", time: "10 hours ago" },
    { id: 5, user: "SnakeEyes", action: "Created a new project", time: "2 months ago" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="ml-[80px] p-6"
    >
      <h1 className="text-2xl font-bold mb-6">Overview</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
        <ul className="space-y-4 hover:cursor-pointer">
          {recentActivities.map((activity) => (
            <motion.li 
              key={activity.id}
              whileHover={{ x: 5 }}
              className="border-b pb-2 last:border-b-0"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{activity.user}</p>
                  <p className="text-gray-600">{activity.action}</p>
                </div>
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default Dashboard;