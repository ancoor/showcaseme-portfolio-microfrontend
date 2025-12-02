import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send } from "lucide-react";
import type { ContactProps } from "./types";
import type { ContactFormData } from "../../../types";

const Contact = ({ onSubmit }: ContactProps) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <motion.section
      key="contact"
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      className="flex-1 p-8 md:p-20 max-w-4xl mx-auto"
    >
      <div className="flex items-center gap-4 mb-12">
        <Mail size={40} style={{ color: "var(--text-primary)" }} />
        <h2
          className="text-4xl md:text-6xl font-black"
          style={{ color: "var(--text-primary)" }}
        >
          TRANSMIT
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block mb-2 font-mono text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            NAME_INPUT
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-4 border bg-transparent font-mono focus:outline-none focus:ring-2 transition-all"
            style={{
              borderColor: "var(--border-primary)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block mb-2 font-mono text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            EMAIL_INPUT
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-4 border bg-transparent font-mono focus:outline-none focus:ring-2 transition-all"
            style={{
              borderColor: "var(--border-primary)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block mb-2 font-mono text-sm"
            style={{ color: "var(--text-secondary)" }}
          >
            MESSAGE_INPUT
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full p-4 border bg-transparent font-mono focus:outline-none focus:ring-2 transition-all resize-none"
            style={{
              borderColor: "var(--border-primary)",
              color: "var(--text-primary)",
            }}
          />
        </div>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 px-8 py-4 border font-bold tracking-widest transition-all duration-300"
          style={{
            backgroundColor: "var(--bg-secondary)",
            borderColor: "var(--text-primary)",
            color: "var(--text-primary)",
          }}
        >
          <Send size={20} />
          SEND_MESSAGE
        </motion.button>
      </form>
    </motion.section>
  );
};

export default Contact;
