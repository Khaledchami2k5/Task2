import { motion } from "framer-motion";
import { useState } from "react";
import { FiSave, FiBell, FiLock, FiUser, FiGlobe, FiMoon } from "react-icons/fi";

const Settings = () => {
  const [settings, setSettings] = useState({
    notifications: true,
    emailUpdates: false,
    darkMode: false,
    language: "english",
    autoSave: true
  });

  const handleChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const saveSettings = () => {
    // In a real app, this would save to backend
    console.log("Settings saved:", settings);
  };

  const settingSections = [
    {
      title: "Account Settings",
      icon: <FiUser className="text-indigo-500" />,
      settings: [
        {
          key: "username",
          label: "Username",
          type: "text",
          value: "KayC",
          disabled: true
        },
        {
          key: "email",
          label: "Email",
          type: "email",
          value: "kayc@example.com"
        }
      ]
    },
    {
      title: "Notification Preferences",
      icon: <FiBell className="text-indigo-500" />,
      settings: [
        {
          key: "notifications",
          label: "Enable Notifications",
          type: "toggle",
          value: settings.notifications
        },
        {
          key: "emailUpdates",
          label: "Email Updates",
          type: "toggle",
          value: settings.emailUpdates
        }
      ]
    },
    {
      title: "Appearance",
      icon: <FiMoon className="text-indigo-500" />,
      settings: [
        {
          key: "darkMode",
          label: "Dark Mode",
          type: "toggle",
          value: settings.darkMode
        },
        {
          key: "language",
          label: "Language",
          type: "select",
          value: settings.language,
          options: [
            { value: "english", label: "English" },
            { value: "spanish", label: "Spanish" },
            { value: "french", label: "French" }
          ]
        }
      ]
    },
    {
      title: "Privacy & Security",
      icon: <FiLock className="text-indigo-500" />,
      settings: [
        {
          key: "autoSave",
          label: "Auto Save",
          type: "toggle",
          value: settings.autoSave
        }
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <button 
            onClick={saveSettings}
            className="flex items-center bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <FiSave className="mr-2" />
            Save Changes
          </button>
        </div>
        
        <div className="space-y-6">
          {settingSections.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: sectionIndex * 0.1 }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="bg-gray-50 px-6 py-4 border-b">
                <div className="flex items-center">
                  {section.icon}
                  <h2 className="ml-2 font-semibold text-gray-800">{section.title}</h2>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                {section.settings.map((setting, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <label htmlFor={setting.key} className="font-medium text-gray-700">
                      {setting.label}
                    </label>
                    
                    {setting.type === "toggle" ? (
                      <div className="relative inline-block w-12 h-6">
                        <input
                          id={setting.key}
                          type="checkbox"
                          className="sr-only"
                          checked={setting.value}
                          onChange={(e) => handleChange(setting.key, e.target.checked)}
                        />
                        <div className={`block w-12 h-6 rounded-full transition-colors ${
                          setting.value ? 'bg-indigo-600' : 'bg-gray-300'
                        }`}></div>
                        <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${
                          setting.value ? 'transform translate-x-6' : ''
                        }`}></div>
                      </div>
                    ) : setting.type === "select" ? (
                      <select
                        id={setting.key}
                        value={setting.value}
                        onChange={(e) => handleChange(setting.key, e.target.value)}
                        className="border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {setting.options.map(option => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={setting.key}
                        type={setting.type}
                        value={setting.value}
                        disabled={setting.disabled}
                        onChange={(e) => handleChange(setting.key, e.target.value)}
                        className="border rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;