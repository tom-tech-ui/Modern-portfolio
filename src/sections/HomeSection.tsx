"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "@/components/shared/Container";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function HomeSection() {
  const experienceItems = ["PatSnap", "Carousell", "ViSenze", "AWS", "OpenAI"];
  const metrics = [
    { value: "8+", label: "Years Building Products" },
    { value: "6", label: "Global Companies" },
    { value: "1M+", label: "Users Impacted" },
    { value: "40%", label: "Performance Gains" },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-32 sm:pt-28 md:pt-32 pb-20 sm:pb-16 md:pb-24">
      {/* Background gradients */}
      <div className="absolute inset-0 -z-20">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[120px] animate-float" />
        <div className="absolute right-0 top-32 h-[400px] w-[400px] rounded-full bg-violet-500/10 blur-[100px] animate-float" />
        <div className="absolute left-0 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[100px] animate-float" />
      </div>

      <Container>
        <div className="grid items-center gap-12 sm:gap-16 lg:gap-20 lg:grid-cols-2">
          {/* LEFT: Text and CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <Badge variant="secondary" className="w-fit px-4 py-2 rounded-full text-sm">
              ✦ Available for Senior AI Engineering Roles
            </Badge>

            <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              Building AI products
              <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                that scale globally.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg md:text-xl leading-7 sm:leading-8 text-black/70 dark:text-white/70">
              Full-stack AI engineer with 8+ years of experience delivering
              enterprise SaaS platforms, intelligent systems, scalable
              infrastructure, and AI-driven products used by millions globally.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
              <Button asChild size="lg" className="rounded-full">
                <Link href="#experience">View Experience</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="#contact">Contact Me</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="rounded-full">
                <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                  Resume
                </Link>
              </Button>
            </div>

            {/* Experience Across Badges */}
            <div className="mt-10 sm:mt-12">
              <p className="mb-3 sm:mb-4 text-base sm:text-lg md:text-xl uppercase tracking-[0.3em] text-black/40 dark:text-white/40">
                Experience Across
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4">
                {experienceItems.map((item) => (
                  <Badge
                    key={item}
                    variant="outline"
                    className="rounded-full px-4 sm:px-5 py-2 sm:py-3 text-sm sm:text-base md:text-lg"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center mt-6 sm:mt-8 lg:mt-0 w-full"
          >
            <div
              className="
                relative
                mx-auto
                w-[180px] sm:w-[240px] md:w-[360px] lg:w-[480px] xl:w-[560px]
                rounded-[28px] md:rounded-[40px]
                p-[2px]
                bg-gradient-to-br from-cyan-500 via-blue-500 to-violet-500
              "
            >
              <div className="overflow-hidden rounded-[26px] md:rounded-[38px] bg-white dark:bg-black">
                <Image
                  src="/images/profile.jpg"
                  alt="Sottojit Roy"
                  width={560}
                  height={760}
                  priority
                  className="w-full h-auto object-cover transition-all duration-700 hover:scale-105"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer / Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative mt-12 sm:mt-16 md:mt-20 overflow-hidden rounded-[40px] border border-white/10 bg-white/50 dark:bg-white/[0.03] backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,.08)] py-6 sm:py-8 md:py-10"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-violet-500/5 pointer-events-none" />
          <div className="grid md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 p-4 sm:p-6 md:p-8">
            {metrics.map((item, idx) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ duration: 0.25 }}
                className="group"
              >
                <Card
                  className="
                    relative h-full
                    border border-black/5 dark:border-white/5
                    bg-white/50 dark:bg-white/[0.02]
                    backdrop-blur-xl
                    p-6 sm:p-8
                    text-center
                    transition-all duration-300
                    hover:shadow-[0_20px_60px_rgba(0,0,0,.08)]
                    dark:hover:shadow-[0_20px_60px_rgba(255,255,255,.03)]
                  "
                >
                  {idx !== 3 && (
                    <div className="absolute right-0 top-1/2 hidden h-12 w-px -translate-y-1 bg-gradient-to-b from-transparent via-black/10 to-transparent dark:via-white/10 md:block" />
                  )}
                  <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 bg-clip-text text-transparent">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.15em] text-black/50 dark:text-white/50">
                    {item.label}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Container>
    </section>
  );
}