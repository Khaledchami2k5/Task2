import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { FiPieChart, FiDatabase, FiTrendingUp, FiHexagon } from "react-icons/fi";

const SplashScreen = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const controls = useAnimation();

  useEffect(() => {
    const sequence = async () => {
      // Initial animation sequence
      await controls.start("visible");
      // Hold for 4 seconds
      await new Promise(resolve => setTimeout(resolve, 4000));
      // Exit animation
      await controls.start("exit");
      setIsVisible(false);
      onComplete();
    };
    sequence();
  }, [controls, onComplete]);

  // Floating shapes component
  const FloatingShape = ({ icon, initialX, initialY, size, delay, duration }) => {
    const IconComponent = icon;
    return (
      <motion.div
        initial={{ 
          x: initialX,
          y: initialY,
          opacity: 0,
          rotate: -45
        }}
        animate={{
          x: [initialX, initialX + 50, initialX],
          y: [initialY, initialY - 80, initialY],
          opacity: [0, 1, 0],
          rotate: [0, 180, 360],
          transition: { 
            duration,
            delay,
            repeat: Infinity,
            ease: "easeInOut"
          }
        }}
        className={`absolute text-indigo-400`}
        style={{ fontSize: `${size}px` }}
      >
        <IconComponent />
      </motion.div>
    );
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={controls}
          variants={{
            visible: { opacity: 1 },
            exit: { opacity: 0 }
          }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-gray-800 flex items-center justify-center z-50 overflow-hidden"
        >
          {/* Animated grid background */}
          <div className="absolute inset-0 overflow-hidden opacity-20">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0, 0.2, 0],
                  transition: { 
                    duration: 3, 
                    delay: i * 0.1,
                    repeat: Infinity 
                  }
                }}
                className="absolute border border-indigo-400"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  width: `${Math.random() * 200 + 50}px`,
                  height: `${Math.random() * 200 + 50}px`,
                  transform: `rotate(${Math.random() * 360}deg)`
                }}
              />
            ))}
          </div>

          {/* Floating shapes */}
          <FloatingShape icon={FiPieChart} initialX="-20%" initialY="30%" size={40} delay={0} duration={8} />
          <FloatingShape icon={FiDatabase} initialX="120%" initialY="60%" size={32} delay={0.5} duration={7} />
          <FloatingShape icon={FiTrendingUp} initialX="50%" initialY="120%" size={36} delay={0.8} duration={9} />
          <FloatingShape icon={FiHexagon} initialX="-10%" initialY="80%" size={28} delay={1.2} duration={6} />

          {/* Main content */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: [0.8, 1.05, 1],
              opacity: 1,
              transition: { 
                duration: 1,
                ease: "backOut"
              }
            }}
            className="relative z-10 text-center"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                transition: { 
                  duration: 4,
                  repeat: Infinity,
                  repeatType: "reverse"
                }
              }}
              className="mb-8"
            >
              <FiPieChart className="w-20 h-20 mx-auto text-indigo-400" />
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ 
                y: 0,
                opacity: 1,
                transition: { 
                  delay: 0.3,
                  duration: 0.8
                }
              }}
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              Dashboard Task
            </motion.h1>

            <motion.div
              initial={{ width: 0 }}
              animate={{ 
                width: "100%",
                transition: { 
                  delay: 0.8,
                  duration: 1.5
                }
              }}
              className="h-1 bg-indigo-500 mx-auto mb-6"
            />

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ 
                y: 0,
                opacity: 1,
                transition: { 
                  delay: 0.5,
                  duration: 0.8
                }
              }}
              className="text-gray-300 text-lg"
            >
              Loading your data...
            </motion.p>

            {/* Animated loading dots */}
            <motion.div className="flex justify-center mt-6 space-x-2">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 0, opacity: 0.5 }}
                  animate={{ 
                    y: [0, -10, 0],
                    opacity: [0.5, 1, 0.5],
                    transition: { 
                      duration: 1.5,
                      delay: i * 0.2,
                      repeat: Infinity
                    }
                  }}
                  className="w-3 h-3 bg-indigo-400 rounded-full"
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SplashScreen;