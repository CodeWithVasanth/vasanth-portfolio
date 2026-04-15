"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const { testimonials } = portfolioData;

const avatarColors = [
  "from-violet-600 to-purple-600",
  "from-cyan-600 to-blue-600",
  "from-emerald-600 to-teal-600",
  "from-orange-600 to-amber-600",
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase mb-3 block">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            What People <span className="text-gradient">Say</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Feedback from clients and colleagues I&apos;ve had the privilege of working with.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group glass rounded-3xl p-8 glow-hover hover:border-violet-500/30 transition-all relative overflow-hidden"
            >
              {/* BG quote mark */}
              <Quote className="absolute top-4 right-6 w-16 h-16 text-violet-500/5 rotate-180" />

              {/* Quote icon */}
              <div className="w-10 h-10 rounded-xl bg-violet-500/15 flex items-center justify-center mb-6">
                <Quote className="w-5 h-5 text-violet-400" />
              </div>

              <blockquote className="text-base text-muted-foreground leading-relaxed mb-8 italic">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-foreground text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
