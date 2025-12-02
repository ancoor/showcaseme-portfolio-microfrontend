import { motion } from "framer-motion";
import { FileText, ExternalLink } from "lucide-react";
import type { BlogProps } from "./types";

const Blog = ({ posts }: BlogProps) => {
  return (
    <motion.section
      key="blog"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-7xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-12">
        <FileText size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          DATA_LOGS
        </h2>
      </div>

      {posts && posts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group p-6 border backdrop-blur-sm transition-all duration-300 hover:shadow-xl"
              style={{
                backgroundColor: "var(--bg-secondary)",
                borderColor: "var(--border-primary)",
              }}
            >
              <div className="flex items-start justify-between mb-3">
                <h3
                  className="text-xl font-bold group-hover:text-(--text-highlight)"
                  style={{ color: "var(--text-primary)" }}
                >
                  {post.title}
                </h3>
                {post.link && (
                  <a
                    href={post.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm hover:opacity-70 transition-opacity"
                    style={{ color: "var(--text-highlight)" }}
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-3 mb-3 text-sm">
                <span style={{ color: "var(--text-secondary)" }}>
                  {post.date}
                </span>
                {post.readTime && (
                  <>
                    <span style={{ color: "var(--text-secondary)" }}>•</span>
                    <span style={{ color: "var(--text-secondary)" }}>
                      {post.readTime}
                    </span>
                  </>
                )}
              </div>

              <p
                className="mb-4 leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                {post.excerpt}
              </p>

              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono"
                      style={{
                        color: "var(--text-primary)",
                        backgroundColor: "var(--bg-primary)",
                      }}
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </motion.article>
          ))}
        </div>
      ) : (
        <p style={{ color: "var(--text-secondary)" }}>
          No blog posts available
        </p>
      )}
    </motion.section>
  );
};

export default Blog;
