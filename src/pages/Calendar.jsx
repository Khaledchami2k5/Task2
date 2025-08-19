import { motion } from "framer-motion";
import { FiPlus, FiChevronLeft, FiChevronRight, FiMoreVertical } from "react-icons/fi";

const Calendar = () => {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);
  
  const events = [
    { id: 1, date: 5, title: "Team Meeting", time: "10:00 AM", color: "bg-indigo-500" },
    { id: 2, date: 8, title: "Project Deadline", time: "12:00 PM", color: "bg-red-500" },
    { id: 3, date: 12, title: "Client Presentation", time: "2:30 PM", color: "bg-green-500" },
    { id: 4, date: 15, title: "Lunch with Team", time: "1:00 PM", color: "bg-yellow-500" },
    { id: 5, date: 20, title: "Product Launch", time: "9:00 AM", color: "bg-purple-500" },
    { id: 6, date: 25, title: "Budget Review", time: "11:00 AM", color: "bg-pink-500" },
  ];

  const today = new Date();
  const currentMonth = today.toLocaleString('default', { month: 'long' });
  const currentYear = today.getFullYear();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Calendar</h1>
          <button className="flex items-center bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
            <FiPlus className="mr-2" />
            New Event
          </button>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <FiChevronLeft />
              </button>
              <h2 className="text-xl font-semibold mx-4">
                {currentMonth} {currentYear}
              </h2>
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <FiChevronRight />
              </button>
            </div>
            
            <div className="flex space-x-2">
              <button className="px-4 py-2 bg-indigo-100 text-indigo-600 rounded-lg font-medium">
                Month
              </button>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                Week
              </button>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-medium">
                Day
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2 mb-2">
            {days.map(day => (
              <div key={day} className="text-center font-medium text-gray-500 py-2">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {dates.map(date => {
              const dayEvents = events.filter(event => event.date === date);
              const isToday = date === today.getDate();
              
              return (
                <motion.div
                  key={date}
                  whileHover={{ scale: 1.02 }}
                  className={`min-h-24 p-2 border rounded-lg ${isToday ? 'bg-indigo-50 border-indigo-200' : 'border-gray-200'}`}
                >
                  <div className={`text-right mb-1 ${isToday ? 'font-bold text-indigo-600' : 'text-gray-700'}`}>
                    {date}
                  </div>
                  <div className="space-y-1">
                    {dayEvents.map(event => (
                      <div 
                        key={event.id} 
                        className={`${event.color} text-white text-xs p-1 rounded truncate`}
                        title={event.title}
                      >
                        {event.title}
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
          
          <div className="space-y-4">
            {events.slice(0, 3).map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center p-3 border rounded-lg hover:bg-gray-50"
              >
                <div className={`${event.color} w-3 h-12 rounded-lg mr-4`}></div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-800">{event.title}</h3>
                  <p className="text-sm text-gray-600">Date: {event.date} {currentMonth} • {event.time}</p>
                </div>
                <button className="text-gray-400 hover:text-gray-600 p-2">
                  <FiMoreVertical />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Calendar;