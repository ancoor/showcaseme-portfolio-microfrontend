import { motion } from "framer-motion";
import { Cpu } from "lucide-react";
import type { SkillsProps } from "./types";

const Skills = ({ skills }: SkillsProps) => {
  return (
    <motion.section
      key="skills"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-12">
        <Cpu size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          SYSTEM_SPECS
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 border backdrop-blur-sm transition-all duration-300 hover:shadow-lg"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-primary)",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: "var(--text-primary)" }}
              />
              <span
                className="text-xs font-mono"
                style={{ color: "var(--text-secondary)" }}
              >
                v{(Math.random() * 10).toFixed(1)}
              </span>
            </div>
            <p
              className="font-bold text-lg"
              style={{ color: "var(--text-primary)" }}
            >
              {skill}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Skills;
