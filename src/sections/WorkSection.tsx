"use client";

import Image from "next/image";
import Container from "@/components/shared/Container";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

const projects = [
  {
    id: "01",
    title: "AgentLoop",
    category: "AI SaaS • 2025",
    description:
      "Built scalable AI workflow orchestration systems, semantic search infrastructure, and enterprise-grade developer tooling for intelligent automation platforms.",
    image: "/images/work/work-1.png",
    stack: ["Next.js", "LangChain", "OpenAI", "Python", "PostgreSQL"],
    metrics: ["35% better search relevance", "40% infrastructure optimization"],
  },
  {
    id: "02",
    title: "MarketScale",
    category: "Marketplace • 2024",
    description:
      "Developed scalable marketplace infrastructure supporting high-volume listings, recommendation systems, and optimized search experiences.",
    image: "/images/work/work-2.png",
    stack: ["React", "Node.js", "Redis", "PostgreSQL", "AWS"],
    metrics: ["1M+ active users", "30% higher engagement"],
  },
  {
    id: "03",
    title: "VisionAI",
    category: "Visual Search • 2023",
    description:
      "Built AI-powered image search infrastructure and low-latency recommendation systems.",
    image: "/images/work/work-3.png",
    stack: ["Python", "PyTorch", "FastAPI", "Docker", "TensorFlow"],
    metrics: ["25% recommendation boost", "40% faster inference"],
  },
  {
    id: "04",
    title: "PayFlow",
    category: "Fintech • 2022",
    description:
      "Engineered secure payment infrastructure and enterprise billing systems.",
    image: "/images/work/work-4.png",
    stack: ["Java", "Spring", "Docker", "AWS", "MySQL"],
    metrics: ["50% deployment speedup", "High-load stability"],
  },
  {
    id: "05",
    title: "NeuralStack",
    category: "LLM Platform • 2025",
    description:
      "Designed AI developer tooling and semantic retrieval systems for production-grade LLM applications.",
    image: "/images/work/work-5.png",
    stack: ["OpenAI", "FastAPI", "Docker", "Vector DB"],
    metrics: ["Enterprise AI workflows", "Retrieval optimization"],
  },
  {
    id: "06",
    title: "CloudForge",
    category: "Cloud Infra • 2024",
    description:
      "Built scalable deployment pipelines and cloud infrastructure systems.",
    image: "/images/work/work-6.png",
    stack: ["AWS", "Docker", "Kubernetes", "Redis"],
    metrics: ["40% deployment optimization", "Improved reliability"],
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="relative overflow-hidden py-20 md:py-28">
      {/* Ambient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-20 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute right-0 bottom-20 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <Container>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-16 md:mb-20"
        >
          <p className="mb-4 text-sm md:text-base tracking-[0.3em] text-cyan-500 uppercase">
            Selected Work
          </p>

          <h2 className="max-w-5xl text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            Products and platforms
            <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
              that moved business metrics.
            </span>
          </h2>
        </motion.div>

        {/* Projects */}
        <div className="space-y-20 md:space-y-24">
          {projects.map((project, index) => {
            const reverse = index % 2 !== 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className={`grid items-center gap-12 md:gap-20 lg:grid-cols-2 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}
                <motion.div
                  whileHover={{ rotateX: 3, rotateY: 3, y: -6 }}
                  className="group relative"
                >
                  <div className="absolute -inset-3 rounded-[32px] bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-violet-500/20 blur-xl opacity-0 transition duration-500 group-hover:opacity-100" />
                  <Card className="overflow-hidden rounded-[32px] border border-white/10 bg-white/40 dark:bg-white/[0.03] backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,.15)]">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={1200}
                      height={800}
                      className="w-full transition-all duration-700 group-hover:scale-105"
                    />
                  </Card>
                </motion.div>

                {/* CONTENT */}
                <div className="space-y-6 md:space-y-8">
                  <div className="text-6xl md:text-7xl font-bold text-black/10 dark:text-white/10">
                    {project.id}
                  </div>

                  <div className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/5 px-4 py-2 text-sm text-cyan-500">
                    {project.category}
                  </div>

                  <h3 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                    <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                      {project.title}
                    </span>
                  </h3>

                  <p className="mt-4 text-base sm:text-lg md:text-xl text-black/70 dark:text-white/70">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                  {project.stack.map((item) => (
                    <motion.div
                      whileHover={{
                        y: -3,
                        scale: 1.03,
                      }}
                      key={item}
                      className="
                        rounded-full
                        border
                        border-white/10

                        bg-white/50
                        dark:bg-white/[0.04]

                        px-4
                        md:px-5

                        py-2

                        text-sm
                        md:text-base
                        lg:text-lg

                        font-medium

                        backdrop-blur-xl

                        transition-all
                      "
                    >
                      {item}
                    </motion.div>
                  ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {project.metrics.map((metric) => (
                    <Card
                      key={metric}
                      className="
                        rounded-2xl

                        border
                        border-white/10

                        bg-white/50
                        dark:bg-white/[0.03]

                        backdrop-blur-xl

                        p-4
                        md:p-5

                        transition-all
                        duration-300

                        hover:-translate-y-1
                      "
                    >
                      <CardContent className="p-0">
                        <p
                          className="
                            text-sm
                            md:text-base
                            lg:text-lg

                            font-medium

                            text-black/80
                            dark:text-white/80
                          "
                        >
                          {metric}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                  {/* CTA */}
                  <div className="mt-4">
                    <motion.button
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-6 sm:px-7 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-lg"
                    >
                      View Project
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
} 