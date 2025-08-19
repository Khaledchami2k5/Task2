import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/ui/SplashScreen";
import Sidebar from "./components/ui/Sidebar";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Team from "./pages/Team";
import Messages from "./pages/Messages";
import Calendar from "./pages/Calendar";
import Settings from "./pages/Settings";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <Router>
      {showSplash ? (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      ) : (
        <div className="flex">
          <Sidebar />
          <div className="flex-1 ml-0 md:ml-20 transition-all duration-300">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/team" element={<Team />} />
              <Route path="/messages" element={<Messages />} />
              <Route path="/calendar" element={<Calendar />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;