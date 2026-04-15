"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, Calendar, User } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const { personal } = portfolioData;

const highlights = [
  { icon: MapPin, label: "Location", value: personal.location },
  { icon: Mail, label: "Email", value: personal.email },
  { icon: Calendar, label: "Status", value: personal.availability },
  { icon: User, label: "Role", value: personal.title },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-violet-600/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container-custom">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase mb-3 block">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Passion meets{" "}
            <span className="text-gradient">Precision</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Avatar / visual side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              {/* Rotating ring */}
              <div className="absolute -inset-4 rounded-full border border-dashed border-violet-500/30 spin-slow" />
              <div className="absolute -inset-8 rounded-full border border-dashed border-cyan-500/20 spin-slow" style={{ animationDirection: "reverse" }} />

              {/* Avatar circle */}
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-violet-600/20 to-cyan-500/20 flex items-center justify-center border-2 border-violet-500/30 glow float-animation">
                <div className="w-56 h-56 rounded-full bg-gradient-to-br from-violet-700/40 to-cyan-600/30 flex items-center justify-center">
                  <span className="text-8xl font-black text-gradient-static select-none">
                    {personal.name.split(" ").map((n: string) => n[0]).join("")}
                  </span>
                </div>
              </div>

              {/* Decorative badge */}
              <motion.div
                className="glass rounded-2xl px-4 py-2"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-sm font-semibold text-emerald-400">Available</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -top-4 -left-4 glass rounded-2xl px-4 py-2"
                animate={{ y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
              >
                <span className="text-sm font-semibold text-violet-400">4+ Years Exp.</span>
              </motion.div>

              {/* Currently Building chip */}
              <motion.div
                className="absolute -bottom-2 -right-8 glass rounded-2xl px-3 py-2 shadow-lg"
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🚀</span>
                  <div>
                    <div className="text-[10px] text-muted-foreground font-medium">Currently Building</div>
                    <div className="text-xs font-bold text-foreground">AI SaaS Products</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content side */}
          <div className="space-y-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              {personal.bio}
            </motion.p>

            {/* Info grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            >
              {highlights.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="glass rounded-xl p-4 flex items-start gap-3 glow-hover transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-violet-500/15 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-violet-400" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground font-medium mb-0.5">{label}</div>
                    <div className="text-sm font-semibold text-foreground">{value}</div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-white font-semibold shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 transition-all"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              Get in Touch
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
