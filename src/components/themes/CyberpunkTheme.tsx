import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Code,
  Cpu,
  Layers,
  Zap,
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Mail,
  FileText,
} from "lucide-react";
import EyeTracker from "../sections/Hero/EyeTracker";
import ThemeToggle3D from "../common/ThemeToggle";

interface CyberpunkThemeProps {
  data: any;
}

const CyberpunkTheme = ({ data }: CyberpunkThemeProps) => {
  const [activeSection, setActiveSection] = useState("hero");
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark(!isDark);

  // CSS Variables for theming
  const themeStyles = {
    "--bg-primary": isDark ? "#000000" : "#f0f9ff", // Sky 50
    "--bg-secondary": isDark
      ? "rgba(8, 51, 68, 0.3)"
      : "rgba(255, 255, 255, 0.8)", // White with opacity
    "--text-primary": isDark ? "#22d3ee" : "#0369a1", // Sky 700
    "--text-secondary": isDark ? "#0e7490" : "#334155", // Slate 700
    "--text-highlight": isDark ? "#ffffff" : "#0c4a6e", // Sky 900
    "--border-primary": isDark ? "rgba(22, 78, 99, 0.5)" : "#bae6fd", // Sky 200 (Solid)
    "--accent-glow": isDark
      ? "rgba(34, 211, 238, 0.2)"
      : "rgba(14, 165, 233, 0.3)", // Stronger glow
    "--nav-bg": isDark ? "rgba(0, 0, 0, 0.8)" : "rgba(255, 255, 255, 0.9)",
  } as React.CSSProperties;

  const navItems = [
    { id: "hero", icon: Terminal, label: "TERMINAL" },
    { id: "experience", icon: Layers, label: "EXP_LOGS" },
    { id: "skills", icon: Cpu, label: "SYS_SPECS" },
    { id: "projects", icon: Code, label: "PROJECTS" },
    { id: "resume", icon: FileText, label: "RESUME" },
    { id: "blog", icon: FileText, label: "DATA_LOGS" },
    { id: "social", icon: ExternalLink, label: "CONNECT" },
    { id: "contact", icon: Mail, label: "TRANSMIT" },
  ];

  return (
    <div
      className="min-h-screen font-mono overflow-hidden transition-colors duration-500"
      style={{
        ...themeStyles,
        backgroundColor: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}
    >
      <ThemeToggle3D isDark={isDark} toggleTheme={toggleTheme} />

      {/* Simple Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-secondary)] to-[var(--bg-primary)] opacity-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--accent-glow)_0%,_transparent_70%)] opacity-30" />
      </div>

      {/* HUD Navigation - Mobile Bottom / Desktop Left */}
      <nav
        className="fixed z-50 bottom-0 left-0 w-full md:w-24 md:h-full md:top-0 backdrop-blur-md border-t md:border-t-0 md:border-r flex md:flex-col justify-around md:justify-center items-center p-2 md:gap-8 transition-colors duration-500"
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--border-primary)",
        }}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`relative group p-3 rounded-lg transition-all duration-300`}
            style={{
              color:
                activeSection === item.id
                  ? "var(--text-primary)"
                  : "var(--text-secondary)",
              backgroundColor:
                activeSection === item.id
                  ? "var(--bg-secondary)"
                  : "transparent",
              boxShadow:
                activeSection === item.id
                  ? "0 0 15px var(--accent-glow)"
                  : "none",
            }}
          >
            <item.icon size={24} />
            <span
              className="absolute left-full ml-4 px-2 py-1 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-primary)",
                borderWidth: "1px",
                color: "var(--text-primary)",
              }}
            >
              {item.label}
            </span>
            {activeSection === item.id && (
              <motion.div
                layoutId="activeNav"
                className="absolute inset-0 rounded-lg"
                style={{
                  borderColor: "var(--text-primary)",
                  borderWidth: "1px",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 md:ml-24 min-h-screen flex flex-col">
        <AnimatePresence mode="wait">
          {activeSection === "hero" && (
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
                  {data.username}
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
                  {data.about}
                </motion.p>

                <div className="flex flex-wrap gap-4 pt-8">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveSection("projects")}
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
                    {data.socials?.github && (
                      <Github
                        className="cursor-pointer transition-colors hover:text-[var(--text-primary)]"
                        style={{ color: "var(--text-secondary)" }}
                      />
                    )}
                    {data.socials?.linkedin && (
                      <Linkedin
                        className="cursor-pointer transition-colors hover:text-[var(--text-primary)]"
                        style={{ color: "var(--text-secondary)" }}
                      />
                    )}
                    {data.socials?.twitter && (
                      <Twitter
                        className="cursor-pointer transition-colors hover:text-[var(--text-primary)]"
                        style={{ color: "var(--text-secondary)" }}
                      />
                    )}
                  </div>
                </div>
              </div>

              <div className="flex-1 w-full h-[400px] hidden md:flex items-center justify-center">
                <EyeTracker />
              </div>
            </motion.section>
          )}

          {activeSection === "experience" && (
            <motion.section
              key="experience"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="flex-1 p-8 md:p-20 max-w-5xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <Layers className="text-purple-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  EXPERIENCE_LOGS
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.5), transparent)",
                  }}
                />
              </h2>

              <div className="relative ml-4 md:ml-8 space-y-12">
                {/* Animated Timeline Line */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-cyan-500 to-transparent opacity-30"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, var(--text-primary), transparent)",
                  }}
                />
                <div
                  className="absolute left-0 top-0 w-0.5 h-full animate-flow-vertical"
                  style={{
                    background:
                      "repeating-linear-gradient(to bottom, transparent 0px, var(--text-primary) 30px, transparent 60px)",
                    backgroundSize: "100% 300%",
                    filter:
                      "drop-shadow(0 0 6px var(--text-primary)) blur(0.5px)",
                    opacity: 0.6,
                  }}
                />

                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="relative pl-8 md:pl-12 group">
                    {/* Timeline Node */}
                    <div
                      className="absolute -left-[9px] top-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-125"
                      style={{
                        backgroundColor: "var(--bg-primary)",
                        border: "2px solid var(--text-primary)",
                        boxShadow:
                          i === 0
                            ? "0 0 15px var(--text-primary), inset 0 0 10px var(--text-primary)"
                            : "none",
                      }}
                    >
                      {/* Inner Fire/Electric Core */}
                      <div
                        className={`w-2 h-2 rounded-full ${
                          i === 0 ? "animate-ping" : ""
                        }`}
                        style={{ backgroundColor: "var(--text-primary)" }}
                      />
                    </div>

                    {/* Content Card */}
                    <div
                      className="p-6 border rounded-xl transition-all duration-300 backdrop-blur-sm group-hover:translate-x-2"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-primary)",
                        boxShadow:
                          i === 0 ? "0 0 20px var(--accent-glow)" : "none",
                      }}
                    >
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                        <h3
                          className="text-xl font-bold"
                          style={{ color: "var(--text-highlight)" }}
                        >
                          Senior Frontend Engineer
                        </h3>
                        <span
                          className="font-mono text-sm"
                          style={{ color: "var(--text-primary)" }}
                        >
                          202{3 - i} - PRESENT
                        </span>
                      </div>
                      <h4 className="text-purple-400 mb-2">
                        TechCorp Industries
                      </h4>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Architected and deployed scalable microfrontend
                        solutions. Optimized rendering performance by 40%. Led a
                        team of 5 developers in building next-gen UI components.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activeSection === "skills" && (
            <motion.section
              key="skills"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="flex-1 p-8 md:p-20 max-w-6xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <Cpu className="text-green-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  SYSTEM_SPECIFICATIONS
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(34, 197, 94, 0.5), transparent)",
                  }}
                />
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {data.skills?.map((skill: string, i: number) => (
                  <motion.div
                    key={i}
                    whileHover={{
                      scale: 1.05,
                      backgroundColor: "rgba(6, 182, 212, 0.1)",
                    }}
                    className="p-4 border rounded-lg flex items-center gap-3 cursor-crosshair group backdrop-blur-sm"
                    style={{ borderColor: "var(--border-primary)" }}
                  >
                    <div
                      className="w-2 h-2 rounded-full transition-colors group-hover:bg-green-400"
                      style={{ backgroundColor: "var(--text-secondary)" }}
                    />
                    <span
                      className="font-mono"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {skill}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {activeSection === "projects" && (
            <motion.section
              key="projects"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="flex-1 p-8 md:p-20 max-w-7xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <Code className="text-pink-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  PROJECT_DATABASE
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(236, 72, 153, 0.5), transparent)",
                  }}
                />
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {data.projects?.map((project: any, i: number) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -10 }}
                    className="group relative border rounded-xl overflow-hidden backdrop-blur-sm"
                    style={{
                      backgroundColor: "var(--bg-primary)",
                      borderColor: "var(--border-primary)",
                    }}
                  >
                    <div
                      className="absolute inset-0 bg-gradient-to-b from-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={
                        {
                          "--tw-gradient-to": "var(--bg-secondary)",
                        } as React.CSSProperties
                      }
                    />

                    {/* Holographic Line */}
                    <div
                      className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent to-transparent transform -translate-x-full group-hover:animate-scan"
                      style={
                        {
                          "--tw-gradient-via": "var(--text-primary)",
                        } as React.CSSProperties
                      }
                    />

                    <div className="p-8 relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-cyan-950/30 rounded-lg border border-cyan-900">
                          <Zap size={20} className="text-yellow-400" />
                        </div>
                        <ExternalLink
                          size={18}
                          className="transition-colors group-hover:text-[var(--text-highlight)]"
                          style={{ color: "var(--text-primary)" }}
                        />
                      </div>

                      <h3
                        className="text-xl font-bold mb-2 transition-colors group-hover:text-[var(--text-primary)]"
                        style={{ color: "var(--text-highlight)" }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="text-sm mb-6 line-clamp-3"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {project.description}
                      </p>

                      <div className="flex gap-2">
                        <span
                          className="text-[10px] px-2 py-1 rounded border"
                          style={{
                            backgroundColor: "var(--bg-secondary)",
                            borderColor: "var(--border-primary)",
                            color: "var(--text-primary)",
                          }}
                        >
                          REACT
                        </span>
                        <span
                          className="text-[10px] px-2 py-1 rounded border"
                          style={{
                            backgroundColor: "var(--bg-secondary)",
                            borderColor: "var(--border-primary)",
                            color: "var(--text-primary)",
                          }}
                        >
                          NODE
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {activeSection === "blog" && (
            <motion.section
              key="blog"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 p-8 md:p-20 max-w-6xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <FileText className="text-yellow-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  DATA_LOGS
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(234, 179, 8, 0.5), transparent)",
                  }}
                />
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2].map((_, i) => (
                  <div
                    key={i}
                    className="p-6 border rounded-xl transition-all duration-300 backdrop-blur-sm hover:border-yellow-500/50"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--border-primary)",
                    }}
                  >
                    <span className="text-xs text-yellow-500 font-mono mb-2 block">
                      LOG_ENTRY_00{i + 1}
                    </span>
                    <h3
                      className="text-xl font-bold mb-3"
                      style={{ color: "var(--text-highlight)" }}
                    >
                      The Future of Microfrontends
                    </h3>
                    <p
                      className="text-sm mb-4"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Exploring the scalability and performance benefits of
                      federated modules in modern web architecture.
                    </p>
                    <button
                      className="text-sm transition-colors flex items-center gap-2 hover:text-[var(--text-highlight)]"
                      style={{ color: "var(--text-primary)" }}
                    >
                      READ_FULL_LOG <ExternalLink size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {activeSection === "resume" && (
            <motion.section
              key="resume"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 p-8 md:p-20 max-w-6xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <FileText className="text-green-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  RESUME_FILE
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(34, 197, 94, 0.5), transparent)",
                  }}
                />
              </h2>

              <div className="w-full max-w-4xl mx-auto">
                <div
                  className="bg-white rounded-lg shadow-2xl overflow-hidden"
                  style={{ height: "80vh" }}
                >
                  <img
                    src="https://res.cloudinary.com/ancoor/image/upload/v1763900390/Resume_001_idn1mv.png"
                    alt="Resume preview"
                    className="w-full h-full object-contain"
                  />
                </div>
                {/* Placeholder for download button when backend is ready */}
                <div className="mt-6 flex justify-center">
                  <button
                    className="px-8 py-4 border font-bold tracking-widest transition-all duration-300 flex items-center gap-3 cursor-not-allowed hover:text-black"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--text-primary)",
                      color: "var(--text-primary)",
                    }}
                    disabled
                  >
                    DOWNLOAD_RESUME (Coming Soon)
                  </button>
                </div>
              </div>
            </motion.section>
          )}

          {activeSection === "social" && (
            <motion.section
              key="social"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex-1 p-8 md:p-20 max-w-4xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <ExternalLink className="text-purple-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  SOCIAL_CONNECT
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(168, 85, 247, 0.5), transparent)",
                  }}
                />
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-8 border rounded-xl transition-all duration-300 backdrop-blur-sm hover:border-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-primary)",
                  }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#0077B5]/20 rounded-lg border border-[#0077B5]/40">
                      <Linkedin size={32} className="text-[#0077B5]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">LinkedIn</h3>
                      <p className="text-cyan-500 text-sm">
                        Professional Network
                      </p>
                    </div>
                  </div>
                  <p className="text-cyan-200/60 text-sm">
                    Connect with me on LinkedIn for professional updates and
                    networking.
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-cyan-400 group-hover:text-white transition-colors">
                    <span className="text-sm">View Profile</span>
                    <ExternalLink size={14} />
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-8 border rounded-xl transition-all duration-300 backdrop-blur-sm hover:border-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-primary)",
                  }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white/20 rounded-lg border border-white/40">
                      <Github size={32} className="text-white" />
                    </div>
                    <div>
                      <h3
                        className="text-xl font-bold"
                        style={{ color: "var(--text-highlight)" }}
                      >
                        GitHub
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Code Repository
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Check out my open-source projects and contributions.
                  </p>
                  <div
                    className="mt-4 flex items-center gap-2 transition-colors group-hover:text-[var(--text-highlight)]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span className="text-sm">View Profile</span>
                    <ExternalLink size={14} />
                  </div>
                </a>

                {/* Twitter */}
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-8 border rounded-xl transition-all duration-300 backdrop-blur-sm hover:border-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-primary)",
                  }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-[#1DA1F2]/20 rounded-lg border border-[#1DA1F2]/40">
                      <Twitter size={32} className="text-[#1DA1F2]" />
                    </div>
                    <div>
                      <h3
                        className="text-xl font-bold"
                        style={{ color: "var(--text-highlight)" }}
                      >
                        Twitter
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Tech Updates
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Follow me for tech insights and industry updates.
                  </p>
                  <div
                    className="mt-4 flex items-center gap-2 transition-colors group-hover:text-[var(--text-highlight)]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span className="text-sm">Follow</span>
                    <ExternalLink size={14} />
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:contact@example.com"
                  className="group p-8 border rounded-xl transition-all duration-300 backdrop-blur-sm hover:border-[var(--text-primary)]"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    borderColor: "var(--border-primary)",
                  }}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-red-500/20 rounded-lg border border-red-500/40">
                      <Mail size={32} className="text-red-400" />
                    </div>
                    <div>
                      <h3
                        className="text-xl font-bold"
                        style={{ color: "var(--text-highlight)" }}
                      >
                        Email
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "var(--text-primary)" }}
                      >
                        Direct Contact
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Reach out directly via email for collaborations.
                  </p>
                  <div
                    className="mt-4 flex items-center gap-2 transition-colors group-hover:text-[var(--text-highlight)]"
                    style={{ color: "var(--text-primary)" }}
                  >
                    <span className="text-sm">Send Email</span>
                    <ExternalLink size={14} />
                  </div>
                </a>
              </div>
            </motion.section>
          )}

          {activeSection === "contact" && (
            <motion.section
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex-1 p-8 md:p-20 max-w-4xl mx-auto w-full"
            >
              <h2 className="text-4xl font-bold mb-12 flex items-center gap-4">
                <Mail className="text-red-500" />
                <span style={{ color: "var(--text-highlight)" }}>
                  TRANSMIT_MESSAGE
                </span>
                <div
                  className="h-px flex-1"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(239, 68, 68, 0.5), transparent)",
                  }}
                />
              </h2>

              <div
                className="border rounded-xl p-8 backdrop-blur-md"
                style={{
                  backgroundColor: "var(--bg-primary)",
                  borderColor: "var(--border-primary)",
                }}
              >
                <form
                  className="space-y-6"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label
                        className="text-xs font-mono"
                        style={{ color: "var(--text-primary)" }}
                      >
                        SENDER_ID
                      </label>
                      <input
                        type="text"
                        className="w-full border rounded p-3 focus:outline-none transition-colors"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          borderColor: "var(--border-primary)",
                          color: "var(--text-highlight)",
                        }}
                        placeholder="Your Name"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        className="text-xs font-mono"
                        style={{ color: "var(--text-primary)" }}
                      >
                        COMM_CHANNEL
                      </label>
                      <input
                        type="email"
                        className="w-full border rounded p-3 focus:outline-none transition-colors"
                        style={{
                          backgroundColor: "var(--bg-secondary)",
                          borderColor: "var(--border-primary)",
                          color: "var(--text-highlight)",
                        }}
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label
                      className="text-xs font-mono"
                      style={{ color: "var(--text-primary)" }}
                    >
                      DATA_PACKET
                    </label>
                    <textarea
                      rows={4}
                      className="w-full border rounded p-3 focus:outline-none transition-colors"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        borderColor: "var(--border-primary)",
                        color: "var(--text-highlight)",
                      }}
                      placeholder="Enter your message..."
                    />
                  </div>
                  <button
                    className="w-full py-4 border font-bold tracking-widest transition-all duration-300 hover:text-black"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      borderColor: "var(--text-primary)",
                      color: "var(--text-primary)",
                    }}
                  >
                    INITIATE_TRANSMISSION
                  </button>
                </form>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default CyberpunkTheme;
