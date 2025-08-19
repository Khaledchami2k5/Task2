import { motion } from "framer-motion";
import { FiUser, FiMail, FiMapPin, FiPhone, FiUsers } from "react-icons/fi";

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "KayC",
      role: "Frontend Developer",
      email: "kayc@example.com",
      location: "Lebanon,Jieh",
      phone: "+961 00 000 000",
      icon: <FiUser className="w-8 h-8 text-indigo-600" />
    },
    {
      id: 2,
      name: "SnakEyes",
      role: "project leader",
      email: "projectleader@example.com",
      location: "Germany",
      phone: "+961 00 000 000",
      icon: <FiUser className="w-8 h-8 text-pink-500" />
    },
    {
      id: 3,
      name: "SuperLeader",
      role: "Team Leader",
      email: "teamleader@example.com",
      location: "Austin, USA",
      phone: "+961 00 000 000",
      icon: <FiUser className="w-8 h-8 text-green-500" />
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-6">
          <FiUsers className="w-8 h-8 text-indigo-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-800">Team Members</h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="w-20 h-20 rounded-full bg-indigo-100 flex items-center justify-center">
                    {member.icon}
                  </div>
                </div>
                
                <h2 className="text-xl font-semibold text-center text-gray-800 mb-1">{member.name}</h2>
                <p className="text-indigo-600 text-center mb-4">{member.role}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <FiMail className="mr-2 text-indigo-500" />
                    <span className="text-sm">{member.email}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <FiMapPin className="mr-2 text-indigo-500" />
                    <span className="text-sm">{member.location}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <FiPhone className="mr-2 text-indigo-500" />
                    <span className="text-sm">{member.phone}</span>
                  </div>
                </div>
                
                <button className="w-full mt-4 bg-indigo-100 text-indigo-600 py-2 rounded-lg font-medium hover:bg-indigo-200 transition-colors">
                  View Profile
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Team;