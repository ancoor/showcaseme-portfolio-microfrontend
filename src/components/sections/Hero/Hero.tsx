import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import type { HeroProps } from "./types";
import EyeTracker from "./EyeTracker";

const Hero = ({ username, about, socials, onNavigate }: HeroProps) => {
  return (
    <motion.section
      key="hero"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 flex flex-col md:flex-row items-center justify-center p-8 md:p-20 max-w-7xl mx-auto gap-12"
    >
      <div className="space-y-6 flex-1">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 text-sm md:text-base"
          style={{ color: "var(--text-secondary)" }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--text-primary)" }}
          />
          <span>SYSTEM_ONLINE</span>
          <span className="hidden md:inline">
            :: ID_{Math.floor(Math.random() * 10000)}
          </span>
        </motion.div>

        <h1
          className="text-5xl md:text-8xl font-black tracking-tighter"
          style={{ color: "var(--text-primary)" }}
        >
          {username}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xl md:text-2xl max-w-2xl leading-relaxed border-l-4 pl-6"
          style={{
            color: "var(--text-secondary)",
            borderColor: "var(--text-primary)",
          }}
        >
          {about}
        </motion.p>

        <div className="flex flex-wrap gap-4 pt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate("projects")}
            className="px-8 py-4 border font-bold tracking-widest transition-all duration-300 clip-path-polygon hover:text-black"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--text-primary)",
              color: "var(--text-primary)",
            }}
          >
            INITIALIZE_PROJECTS
          </motion.button>

          <div className="flex gap-4 items-center px-6">
            {socials?.github && (
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github
                  className="cursor-pointer transition-colors hover:text-(--text-primary)"
                  style={{ color: "var(--text-secondary)" }}
                />
              </a>
            )}
            {socials?.linkedin && (
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin
                  className="cursor-pointer transition-colors hover:text-(--text-primary)"
                  style={{ color: "var(--text-secondary)" }}
                />
              </a>
            )}
            {socials?.twitter && (
              <a
                href={socials.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter
                  className="cursor-pointer transition-colors hover:text-(--text-primary)"
                  style={{ color: "var(--text-secondary)" }}
                />
              </a>
            )}
            {socials?.email && (
              <a href={`mailto:${socials.email}`}>
                <Mail
                  className="cursor-pointer transition-colors hover:text-(--text-primary)"
                  style={{ color: "var(--text-secondary)" }}
                />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center">
        <EyeTracker />
      </div>
    </motion.section>
  );
};

export default Hero;
