import { motion } from "framer-motion";
import { FileText, Download } from "lucide-react";
import type { ResumeProps } from "./types";

const Resume = ({ resumeUrl }: ResumeProps) => {
  return (
    <motion.section
      key="resume"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-7xl mx-auto flex flex-col items-center justify-center"
    >
      <div className="flex items-center gap-4 mb-12">
        <FileText size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          RESUME
        </h2>
      </div>

      <div className="text-center space-y-8">
        <p
          className="text-xl max-w-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          Download my resume to learn more about my experience and skills.
        </p>

        {resumeUrl ? (
          <motion.a
            href={resumeUrl}
            download
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 border font-bold tracking-widest transition-all duration-300"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--text-primary)",
              color: "var(--text-primary)",
            }}
          >
            <Download size={24} />
            DOWNLOAD_RESUME
          </motion.a>
        ) : (
          <p style={{ color: "var(--text-secondary)" }}>Resume not available</p>
        )}
      </div>
    </motion.section>
  );
};

export default Resume;
