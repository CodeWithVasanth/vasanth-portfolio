"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, ChevronRight, Filter } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";

const { projects } = portfolioData;

const placeholderColors: Record<number, string> = {
  1: "from-violet-900/60 to-violet-700/30",
  2: "from-cyan-900/60 to-cyan-700/30",
  3: "from-indigo-900/60 to-blue-700/30",
  4: "from-emerald-900/60 to-teal-700/30",
  5: "from-orange-900/60 to-amber-700/30",
};

const placeholderIcon: Record<number, string> = {
  1: "🤖",
  2: "⚡",
  3: "📱",
  4: "📊",
  5: "🔄",
};

// Collect all unique tags across all projects
const allTags = Array.from(new Set(projects.flatMap((p) => p.tags))).sort();

export default function ProjectsSection() {
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const displayed = useMemo(() => {
    let result = featuredOnly ? projects.filter((p) => p.featured) : projects;
    if (activeTags.length > 0) {
      result = result.filter((p) =>
        activeTags.every((t) => p.tags.includes(t))
      );
    }
    return result;
  }, [featuredOnly, activeTags]);

  const filterKey = `${featuredOnly}-${activeTags.join(",")}`;

  return (
    <section id="projects" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase mb-3 block">
            Portfolio
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            A selection of real-world products I&apos;ve designed, developed and shipped.
          </p>
        </motion.div>

        {/* Filters Row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4 mb-10"
        >
          {/* Featured toggle */}
          <div className="flex gap-2">
            <button
              onClick={() => setFeaturedOnly(false)}
              className={`relative px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                !featuredOnly ? "text-white" : "text-muted-foreground hover:text-foreground glass"
              }`}
            >
              {!featuredOnly && (
                <motion.span
                  layoutId="proj-filter"
                  className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-xl"
                />
              )}
              <span className="relative z-10">All Projects</span>
            </button>
            <button
              onClick={() => setFeaturedOnly(true)}
              className={`relative px-5 py-2 rounded-xl text-sm font-semibold transition-all ${
                featuredOnly ? "text-white" : "text-muted-foreground hover:text-foreground glass"
              }`}
            >
              {featuredOnly && (
                <motion.span
                  layoutId="proj-filter"
                  className="absolute inset-0 bg-gradient-to-r from-violet-600 to-violet-500 rounded-xl"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" />
                Featured
              </span>
            </button>
          </div>

          {/* Tech-stack tag filters */}
          <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
            <span className="flex items-center gap-1 text-xs text-muted-foreground font-medium">
              <Filter className="w-3 h-3" /> Filter by tech:
            </span>
            {allTags.map((tag) => {
              const isActive = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                    isActive
                      ? "bg-violet-600 text-white border-violet-600 shadow-lg shadow-violet-500/25"
                      : "glass text-muted-foreground border-border hover:border-violet-500/40 hover:text-violet-400"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {activeTags.length > 0 && (
              <button
                onClick={() => setActiveTags([])}
                className="px-3 py-1 rounded-full text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                Clear ✕
              </button>
            )}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filterKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayed.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-3 text-center py-16 text-muted-foreground"
              >
                <div className="text-4xl mb-3">🔍</div>
                <p className="text-sm font-medium">No projects match these filters.</p>
                <button
                  onClick={() => { setActiveTags([]); setFeaturedOnly(false); }}
                  className="mt-3 text-xs text-violet-400 hover:text-violet-300 transition-colors underline underline-offset-2"
                >
                  Clear filters
                </button>
              </motion.div>
            ) : (
              displayed.map((project, i) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="group glass rounded-3xl overflow-hidden glow-hover hover:border-violet-500/30 transition-all flex flex-col"
                >
                  {/* Project image */}
                  <div
                    className={`relative h-48 bg-gradient-to-br ${placeholderColors[project.id] ?? "from-gray-900 to-gray-800"} flex items-center justify-center overflow-hidden`}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() => {/* silently fall through to emoji */}}
                      />
                    ) : null}
                    {/* Fallback emoji (shown if image not found) */}
                    <span className="text-6xl select-none opacity-40 group-hover:scale-110 transition-transform duration-500">
                      {placeholderIcon[project.id] ?? "💻"}
                    </span>
                    {project.featured && (
                      <span className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-violet-600/80 backdrop-blur-sm text-white text-xs font-semibold z-10">
                        <Star className="w-3 h-3" fill="currentColor" />
                        Featured
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-violet-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => !activeTags.includes(tag) && toggleTag(tag)}
                          className={`px-2.5 py-0.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                            activeTags.includes(tag)
                              ? "bg-violet-600 text-white border-violet-600"
                              : "bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30 hover:bg-violet-500/25"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 text-white text-sm font-semibold hover:from-violet-500 hover:to-violet-400 transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Live Demo
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl glass text-sm font-semibold hover:border-violet-500/40 hover:text-violet-400 transition-all"
                      >
                        <FaGithub className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              ))
            )}
          </motion.div>
        </AnimatePresence>

        {/* View more CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href={portfolioData.personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-sm font-semibold hover:border-violet-500/40 hover:text-violet-400 transition-all"
          >
            <FaGithub className="w-4 h-4" />
            View All on GitHub
            <ChevronRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
