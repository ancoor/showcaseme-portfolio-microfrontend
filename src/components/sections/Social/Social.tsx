import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Globe,
} from "lucide-react";
import type { SocialProps } from "./types";

const Social = ({ socials }: SocialProps) => {
  const socialLinks = [
    { icon: Github, label: "GitHub", url: socials.github, key: "github" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: socials.linkedin,
      key: "linkedin",
    },
    { icon: Twitter, label: "Twitter", url: socials.twitter, key: "twitter" },
    {
      icon: Mail,
      label: "Email",
      url: socials.email ? `mailto:${socials.email}` : undefined,
      key: "email",
    },
    { icon: Globe, label: "Website", url: socials.website, key: "website" },
  ].filter((link) => link.url);

  return (
    <motion.section
      key="social"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-7xl mx-auto flex flex-col items-center justify-center"
    >
      <div className="flex items-center gap-4 mb-12">
        <ExternalLink size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          CONNECT
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.key}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group p-8 border backdrop-blur-sm transition-all duration-300 hover:shadow-xl flex flex-col items-center gap-4"
            style={{
              backgroundColor: "var(--bg-secondary)",
              borderColor: "var(--border-primary)",
            }}
          >
            <link.icon
              size={48}
              className="group-hover:text-(--text-highlight) transition-colors"
              style={{ color: "var(--text-primary)" }}
            />
            <span
              className="font-bold text-lg group-hover:text-(--text-highlight) transition-colors"
              style={{ color: "var(--text-primary)" }}
            >
              {link.label}
            </span>
          </motion.a>
        ))}
      </div>
    </motion.section>
  );
};

export default Social;
