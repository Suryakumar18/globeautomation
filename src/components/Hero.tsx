"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, Shield, Award, Clock, Users, ChevronRight } from "lucide-react";

const stats = [
  { value: "500+", label: "Installations", icon: Shield },
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "98%", label: "Client Satisfaction", icon: Users },
  { value: "24/7", label: "Support Available", icon: Clock },
];

const heroImages = {
  main: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=80",
  ups: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=80",
  solar: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=400&q=80",
  industrial: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80",
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.92]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 0.4]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Animated background with parallax */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-black dark:via-black dark:to-neutral-950"
      >
        <div className="absolute inset-0 hero-grid opacity-40" />

        {/* Gradient orbs */}
        <motion.div
          className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-primary/5 dark:bg-primary/10 blur-[120px]"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-primary/5 dark:bg-primary/8 blur-[120px]"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        {/* Floating particles */}
        {[
          { l: 5, t: 12, d: 3.2, dl: 0.1 },
          { l: 15, t: 45, d: 5.1, dl: 1.2 },
          { l: 25, t: 78, d: 4.3, dl: 2.5 },
          { l: 35, t: 23, d: 6.0, dl: 0.8 },
          { l: 45, t: 56, d: 3.8, dl: 3.1 },
          { l: 55, t: 89, d: 5.5, dl: 1.9 },
          { l: 65, t: 34, d: 4.7, dl: 4.2 },
          { l: 75, t: 67, d: 3.5, dl: 0.5 },
          { l: 85, t: 15, d: 6.2, dl: 2.0 },
          { l: 95, t: 41, d: 4.1, dl: 3.7 },
          { l: 10, t: 72, d: 5.8, dl: 1.5 },
          { l: 50, t: 91, d: 4.5, dl: 0.3 },
          { l: 70, t: 28, d: 5.3, dl: 2.8 },
          { l: 90, t: 53, d: 6.5, dl: 1.1 },
        ].map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/20 dark:bg-primary/30 rounded-full"
            style={{ left: `${p.l}%`, top: `${p.t}%` }}
            animate={{ y: [0, -30, 0], opacity: [0, 1, 0] }}
            transition={{ duration: p.d, repeat: Infinity, delay: p.dl }}
          />
        ))}
      </motion.div>

      {/* Scroll overlay fade */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-white dark:bg-black z-[1] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content with parallax */}
          <motion.div style={{ y: textY }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Trusted Power Solutions Since 2009
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight text-neutral-900 dark:text-white"
            >
              Powering Homes &{" "}
              <span className="text-gradient">Industries</span> With Reliable
              Energy
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed"
            >
              Trusted UPS, Battery, Stabilizer & Solar System experts in
              Coimbatore. We deliver premium power solutions for commercial and
              residential needs with guaranteed reliability.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-light text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/25 hover:-translate-y-0.5"
              >
                Get Free Consultation
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 text-neutral-900 dark:text-white font-semibold rounded-xl border border-neutral-200 dark:border-white/10 hover:border-neutral-300 dark:hover:border-white/20 transition-all duration-300"
              >
                Explore Services
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-12 flex items-center gap-6 text-sm text-neutral-500"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                ISO Certified
              </div>
              <div className="w-px h-4 bg-neutral-300 dark:bg-neutral-700" />
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                Authorized Dealer
              </div>
              <div className="w-px h-4 bg-neutral-300 dark:bg-neutral-700 hidden sm:block" />
              <div className="hidden sm:flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                24/7 Support
              </div>
            </motion.div>
          </motion.div>

          {/* Hero image composition */}
          <motion.div
            style={{ y: imageY, scale: imageScale }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main hero image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10 dark:shadow-black/40"
              >
                <div className="aspect-[4/3] relative">
                  <Image
                    src={heroImages.main}
                    alt="Solar panel installation by Globe Automation"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="glass-light rounded-xl px-4 py-3 backdrop-blur-md bg-white/80 dark:bg-black/60">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Latest Project
                          </p>
                          <p className="text-sm font-semibold text-neutral-900 dark:text-white">
                            50KW Solar Installation
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Savings
                          </p>
                          <p className="text-sm font-bold text-primary">
                            90% Reduced
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating UPS image card */}
              <motion.div
                initial={{ opacity: 0, x: -40, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="absolute -left-12 top-12 z-10"
              >
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-36 h-28 rounded-2xl overflow-hidden shadow-xl shadow-black/10 dark:shadow-black/30 border-2 border-white dark:border-neutral-800"
                >
                  <Image
                    src={heroImages.ups}
                    alt="UPS and server solutions"
                    fill
                    className="object-cover"
                    sizes="144px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <p className="absolute bottom-2 left-3 text-[10px] font-semibold text-white">
                    UPS Systems
                  </p>
                </motion.div>
              </motion.div>

              {/* Floating solar image card */}
              <motion.div
                initial={{ opacity: 0, x: 40, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="absolute -right-8 bottom-24 z-10"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  className="w-40 h-28 rounded-2xl overflow-hidden shadow-xl shadow-black/10 dark:shadow-black/30 border-2 border-white dark:border-neutral-800"
                >
                  <Image
                    src={heroImages.solar}
                    alt="Solar energy solutions"
                    fill
                    className="object-cover"
                    sizes="160px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <p className="absolute bottom-2 left-3 text-[10px] font-semibold text-white">
                    Solar Energy
                  </p>
                </motion.div>
              </motion.div>

              {/* Stats floating card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1, duration: 0.5 }}
                className="absolute -right-4 top-6 z-10"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
                  className="glass-light rounded-xl px-4 py-3 backdrop-blur-md"
                >
                  <div className="text-xs text-neutral-500 dark:text-neutral-400">
                    Active Projects
                  </div>
                  <div className="text-lg font-bold text-neutral-900 dark:text-white">
                    120+
                  </div>
                </motion.div>
              </motion.div>

              {/* Decorative rotating ring */}
              <motion.div
                className="absolute -top-8 -left-8 w-28 h-28 rounded-full border border-primary/15 dark:border-primary/20"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              >
                <div className="absolute top-0 left-1/2 w-2 h-2 rounded-full bg-primary/40" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 + i * 0.1 }}
              className="glass-light rounded-2xl p-6 text-center group hover:bg-primary/5 transition-colors duration-300"
            >
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
              <div className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-neutral-400 dark:text-neutral-500 tracking-widest uppercase">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-4 h-4 text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
