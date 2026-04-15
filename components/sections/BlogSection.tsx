"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Tag } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const { blog } = portfolioData;

const tagColors = [
  "text-violet-400 bg-violet-500/15 border-violet-500/30",
  "text-cyan-400 bg-cyan-500/15 border-cyan-500/30",
  "text-emerald-400 bg-emerald-500/15 border-emerald-500/30",
  "text-amber-400 bg-amber-500/15 border-amber-500/30",
];

export default function BlogSection() {
  if (!blog || blog.length === 0) return null;

  return (
    <section id="blog" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="absolute right-0 top-1/3 w-80 h-80 bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-sm font-semibold text-violet-400 tracking-widest uppercase mb-3 block">
            Writing
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Thoughts &amp; <span className="text-gradient">Articles</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Deep dives, tutorials, and practical insights from building AI-powered products.
          </p>
        </motion.div>

        {/* Blog Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {blog.map((post, i) => (
            <motion.a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group glass rounded-3xl p-6 flex flex-col gap-4 glow-hover hover:border-violet-500/30 transition-all relative overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-600 via-cyan-500 to-violet-600 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {post.tags.map((tag, ti) => (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${tagColors[ti % tagColors.length]}`}
                  >
                    <Tag className="w-2.5 h-2.5" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold leading-snug text-foreground group-hover:text-violet-300 transition-colors flex-1">
                {post.title}
              </h3>

              {/* Summary */}
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                {post.summary}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-border/50">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{post.readTime}</span>
                  <span className="text-muted-foreground/40">·</span>
                  <span>{post.date}</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-violet-400 group-hover:text-violet-300 transition-colors">
                  Read
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="https://medium.com/@vasanthg"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass text-sm font-semibold hover:border-violet-500/40 hover:text-violet-400 transition-all"
          >
            View All Articles
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
