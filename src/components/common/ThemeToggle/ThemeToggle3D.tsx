import React from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface ThemeToggle3DProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeToggle3D: React.FC<ThemeToggle3DProps> = ({
  isDark,
  toggleTheme,
}) => {
  return (
    <div className="fixed top-6 right-6 z-50 perspective-1000">
      <div className="relative group">
        {/* Holographic Base */}
        <div
          className="absolute inset-0 rounded-xl blur-md transition-all duration-500"
          style={{
            background: isDark
              ? "linear-gradient(45deg, #06b6d4, #3b82f6)"
              : "linear-gradient(45deg, #f59e0b, #ef4444)",
            opacity: 0.6,
          }}
        />

        {/* Main Switch Body */}
        <motion.button
          onClick={toggleTheme}
          className="relative w-24 h-12 rounded-xl border-2 backdrop-blur-xl overflow-hidden shadow-2xl transition-all duration-500"
          style={{
            borderColor: isDark
              ? "rgba(6, 182, 212, 0.5)"
              : "rgba(245, 158, 11, 0.5)",
            background: isDark
              ? "rgba(0, 0, 0, 0.8)"
              : "rgba(255, 255, 255, 0.9)",
            boxShadow: isDark
              ? "0 0 20px rgba(6, 182, 212, 0.3), inset 0 0 10px rgba(6, 182, 212, 0.1)"
              : "0 0 20px rgba(245, 158, 11, 0.3), inset 0 0 10px rgba(245, 158, 11, 0.1)",
          }}
          whileHover={{ scale: 1.05, rotateX: 10 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Internal Grid Pattern */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(${
                isDark ? "#06b6d4" : "#f59e0b"
              } 1px, transparent 1px), linear-gradient(90deg, ${
                isDark ? "#06b6d4" : "#f59e0b"
              } 1px, transparent 1px)`,
              backgroundSize: "10px 10px",
            }}
          />

          {/* Sliding Mechanism */}
          <motion.div
            className="absolute top-1 bottom-1 w-10 rounded-lg flex items-center justify-center shadow-lg z-10"
            animate={{
              x: isDark ? 4 : 52,
              backgroundColor: isDark ? "#06b6d4" : "#f59e0b",
            }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            <motion.div
              animate={{ rotate: isDark ? 0 : 180 }}
              transition={{ duration: 0.5 }}
            >
              {isDark ? (
                <Moon size={20} className="text-black fill-current" />
              ) : (
                <Sun size={20} className="text-white fill-current" />
              )}
            </motion.div>
          </motion.div>

          {/* Status Indicators */}
          <div className="absolute inset-0 flex justify-between items-center px-3 font-mono text-[10px] font-bold pointer-events-none">
            <span
              className={`transition-all duration-300 ${
                isDark
                  ? "opacity-100 text-cyan-400"
                  : "opacity-60 text-slate-600"
              }`}
            >
              NIGHT
            </span>
            <span
              className={`transition-all duration-300 ${
                isDark
                  ? "opacity-60 text-gray-400"
                  : "opacity-100 text-amber-600"
              }`}
            >
              DAY
            </span>
          </div>

          {/* Scanline Effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-transparent h-[200%] w-full animate-scan pointer-events-none opacity-30" />
        </motion.button>

        {/* Decorative Elements */}
        <div
          className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 rounded-tr-lg transition-colors duration-500"
          style={{ borderColor: isDark ? "#06b6d4" : "#f59e0b" }}
        />
        <div
          className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 rounded-bl-lg transition-colors duration-500"
          style={{ borderColor: isDark ? "#06b6d4" : "#f59e0b" }}
        />
      </div>
    </div>
  );
};

export default ThemeToggle3D;
