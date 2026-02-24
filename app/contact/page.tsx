"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form submitted (we'll connect backend later)");
  };

  return (
    <main className="min-h-screen px-8 md:px-20 pt-40 pb-32">

      {/* Header */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-7xl font-semibold tracking-tight leading-[1.1] max-w-4xl"
      >
        Let’s build something
        <br />
        that scales.
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-8 text-lg text-black/60 max-w-2xl"
      >
        Have a project, opportunity, or idea in mind?
        I’m open to full-time roles, remote work,
        and product collaborations.
      </motion.p>

      {/* Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="mt-16 max-w-2xl space-y-8"
      >
        <div>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border-b border-black/20 pb-3 focus:outline-none focus:border-black transition"
          />
        </div>

        <div>
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full border-b border-black/20 pb-3 focus:outline-none focus:border-black transition"
          />
        </div>

        <div>
          <textarea
            name="message"
            placeholder="Tell me about your project..."
            value={form.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full border-b border-black/20 pb-3 focus:outline-none focus:border-black transition resize-none"
          />
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium transition hover:opacity-80"
        >
          Send Message
        </button>
      </motion.form>

      {/* Direct Email Option */}
      <div className="mt-16 text-black/50 text-sm">
        Or email directly at{" "}
        <a
          href="mailto:your@email.com"
          className="underline hover:text-black transition"
        >
          stan.cardozo@gmail.com
        </a>
      </div>

    </main>
  );
}
