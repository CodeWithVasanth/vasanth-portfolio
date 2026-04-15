"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, Building2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const { experience } = portfolioData;

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Subtle alternate bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-violet-950/5 to-background pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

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
            Career
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            My professional journey — growing from developer to technical leader.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-violet-500/20 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experience.map((job, i) => (
              <motion.div
                key={job.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative sm:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-violet-700 flex items-center justify-center shadow-lg shadow-violet-500/20 hidden sm:flex">
                  <Briefcase className="w-5 h-5 text-white" />
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-6 glow-hover hover:border-violet-500/30 transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">{job.role}</h3>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5 text-violet-400" />
                          <span className="font-medium text-violet-600 dark:text-violet-300">{job.company}</span>
                        </span>
                        {(job as { companyNote?: string }).companyNote && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border font-medium">
                            {(job as { companyNote?: string }).companyNote}
                          </span>
                        )}
                        <span className="text-muted-foreground/40">·</span>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-600 dark:text-violet-400 border border-violet-500/30 font-medium">
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground shrink-0 glass px-3 py-1.5 rounded-lg">
                      <Calendar className="w-3.5 h-3.5" />
                      {job.period}
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted text-muted-foreground border border-border"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
