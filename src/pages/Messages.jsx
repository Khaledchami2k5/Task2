import { motion } from "framer-motion";
import { FiSearch, FiPlus, FiMoreVertical, FiMessageSquare, FiUser } from "react-icons/fi";

const Messages = () => {
  const conversations = [
    {
      id: 1,
      name: "KayC",
      icon: <FiUser className="w-6 h-6 text-indigo-600" />,
      lastMessage: "Hey, did you recieve my task?",
      time: "10:30 AM",
      unread: 2
    },
    {
      id: 2,
      name: "SnakeEyes",
      icon: <FiUser className="w-6 h-6 text-pink-500" />,
      lastMessage: "Sabaho",
      time: "Yesterday",
      unread: 0
    },
    {
      id: 3,
      name: "SuperLeader",
      icon: <FiUser className="w-6 h-6 text-green-500" />,
      lastMessage: "When is the next team meeting?",
      time: "Yesterday",
      unread: 1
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
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center">
            <FiMessageSquare className="w-8 h-8 text-indigo-600 mr-3" />
            <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
          </div>
          <button className="flex items-center bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
            <FiPlus className="mr-2" />
            New Conversation
          </button>
        </div>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-4 border-b">
            <div className="relative">
              <FiSearch className="absolute left-3 top-3 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search conversations..." 
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
          
          <div className="divide-y">
            {conversations.map((conversation, index) => (
              <motion.div
                key={conversation.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 flex items-center hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center">
                    {conversation.icon}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-gray-800 truncate">{conversation.name}</h3>
                    <span className="text-sm text-gray-500">{conversation.time}</span>
                  </div>
                  <p className="text-gray-600 truncate">{conversation.lastMessage}</p>
                </div>
                
                <div className="flex items-center ml-4">
                  {conversation.unread > 0 && (
                    <span className="bg-indigo-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center mr-2">
                      {conversation.unread}
                    </span>
                  )}
                  <button className="text-gray-400 hover:text-gray-600">
                    <FiMoreVertical />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Messages;