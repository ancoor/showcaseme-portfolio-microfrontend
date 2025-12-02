import { motion } from "framer-motion";
import { Layers, Zap } from "lucide-react";
import type { ExperienceProps } from "./types";

const Experience = ({ experience }: ExperienceProps) => {
  return (
    <motion.section
      key="experience"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-12">
        <Layers size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          EXP_LOGS
        </h2>
      </div>

      <div className="relative">
        {/* Timeline Line with Electric Flow Animation */}
        <div
          className="absolute left-8 top-0 bottom-0 w-0.5 overflow-hidden"
          style={{ backgroundColor: "var(--border-primary)" }}
        >
          <div
            className="absolute inset-0 w-full animate-electric-flow"
            style={{
              background:
                "linear-gradient(to top, transparent 0%, var(--text-primary) 50%, transparent 100%)",
              filter: "blur(2px)",
            }}
          />
        </div>

        <div className="space-y-12">
          {experience && experience.length > 0 ? (
            experience.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div
                  className="absolute left-6 top-6 w-4 h-4 rounded-full border-2"
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    borderColor: "var(--text-primary)",
                    boxShadow: "0 0 10px var(--accent-glow)",
                  }}
                />

                <div
                  className="p-6 border backdrop-blur-sm hover:shadow-xl transition-all duration-300"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-primary)",
                  }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3
                      className="text-2xl font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {exp.title}
                    </h3>
                    <Zap
                      size={20}
                      className="animate-pulse"
                      style={{ color: "var(--text-primary)" }}
                    />
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <p
                      className="font-semibold"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {exp.company}
                    </p>
                    <span
                      className="text-sm font-mono"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  <p
                    className="mb-4 leading-relaxed"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {exp.description}
                  </p>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-mono border"
                          style={{
                            color: "var(--text-primary)",
                            borderColor: "var(--border-primary)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))
          ) : (
            <p style={{ color: "var(--text-secondary)" }}>
              No experience data available
            </p>
          )}
        </div>
      </div>
    </motion.section>
  );
};

export default Experience;
