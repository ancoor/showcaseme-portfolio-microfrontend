import { motion } from "framer-motion";
import { Code, ExternalLink, Github } from "lucide-react";
import type { ProjectsProps } from "./types";

const Projects = ({ projects }: ProjectsProps) => {
  return (
    <motion.section
      key="projects"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-12">
        <Code size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          PROJECTS
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 }}
            whileHover={{ scale: 1.02 }}
            className="group p-8 border backdrop-blur-sm transition-all duration-300 hover:shadow-2xl"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-primary)",
            }}
          >
            <div className="flex items-start justify-between mb-4">
              <h3
                className="text-2xl font-bold group-hover:text-(--text-highlight)"
                style={{ color: "var(--text-primary)" }}
              >
                {project.title}
              </h3>
              <div className="flex gap-2">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                  >
                    <Github
                      size={20}
                      className="hover:text-(--text-primary)"
                      style={{ color: "var(--text-secondary)" }}
                    />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors"
                  >
                    <ExternalLink
                      size={20}
                      className="hover:text-(--text-primary)"
                      style={{ color: "var(--text-secondary)" }}
                    />
                  </a>
                )}
              </div>
            </div>

            <p
              className="mb-4 leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {project.description}
            </p>

            {project.technologies && project.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-mono border"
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
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
