"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiAngular, SiFlutter, SiNodedotjs, SiPostgresql, SiMongodb,
  SiFastapi, SiFlask, SiPython, SiDocker, SiGit, SiFigma,
  SiFirebase
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { BrainCircuit } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const { skills } = portfolioData;

type IconType = React.ComponentType<{ style?: React.CSSProperties; className?: string }>;

const iconMap: Record<string, IconType> = {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss,
  SiAngular, SiFlutter, SiNodedotjs, SiPostgresql, SiMongodb,
  SiFastapi, SiFlask, SiPython, SiDocker, SiGit, SiFigma,
  SiFirebase,
  SiIbm: BrainCircuit as IconType,
  SiAmazonwebservices: FaAws as IconType,
};

const levelStyles: Record<string, string> = {
  Expert: "text-violet-400 bg-violet-500/15 border-violet-500/30",
  Proficient: "text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
  Learning: "text-amber-400 bg-amber-500/15 border-amber-500/30",
};

const categories = [
  { key: "frontend", label: "Frontend", data: skills.frontend },
  { key: "backend", label: "Backend", data: skills.backend },
  { key: "tools", label: "Tools & DevOps", data: skills.tools },
];

export default function SkillsSection() {
  const [active, setActive] = useState("frontend");
  const currentCategory = categories.find(c => c.key === active)!;

  return (
    <section id="skills" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-cyan-400 tracking-widest uppercase mb-3 block">
            Technical Skills
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            My <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Technologies I use daily to build robust, performant, and beautiful products.
          </p>
          {/* Proficiency legend */}
          <div className="flex justify-center gap-4 mt-5">
            {Object.entries(levelStyles).map(([level, cls]) => (
              <span key={level} className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cls}`}>
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {level}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center gap-2 mb-10"
        >
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === cat.key
                  ? "text-white"
                  : "text-muted-foreground hover:text-foreground glass"
              }`}
            >
              {active === cat.key && (
                <motion.span
                  layoutId="skill-tab"
                  className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-xl"
                />
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            {currentCategory.data.map((skill, i) => {
              const Icon = iconMap[skill.icon];
              const level = (skill as { level?: string }).level ?? "Proficient";
              const levelCls = levelStyles[level] ?? levelStyles["Proficient"];
              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="group glass rounded-2xl p-5 flex flex-col items-center gap-2 glow-hover hover:border-violet-500/30 transition-all cursor-default"
                >
                  {Icon ? (
                    <Icon style={{ color: skill.color }} className="w-8 h-8 transition-transform group-hover:scale-110" />
                  ) : (
                    <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-400 font-bold text-xs">
                      {skill.name.substring(0, 2)}
                    </div>
                  )}
                  <span className="text-xs font-semibold text-center text-muted-foreground group-hover:text-foreground transition-colors">
                    {skill.name}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${levelCls}`}>
                    {level}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
