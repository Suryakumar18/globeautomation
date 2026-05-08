"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Managing Director, KPR Textiles",
    content:
      "Globe Automation installed a 100KVA UPS system for our textile mill. Their technical expertise and after-sales support is exceptional. Zero downtime since installation.",
    rating: 5,
    initials: "RK",
  },
  {
    name: "Priya Shanmugam",
    role: "Homeowner, RS Puram",
    content:
      "We installed a 5KW solar system through Globe Automation. Our electricity bill dropped from ₹8,000 to under ₹800. The team was professional and completed everything in 3 days.",
    rating: 5,
    initials: "PS",
  },
  {
    name: "Mohammed Ashraf",
    role: "CEO, Coimbatore Electronics",
    content:
      "Reliable UPS and stabilizer solutions for our electronics showroom. Their 24/7 AMC service gives us complete peace of mind. Highly recommended.",
    rating: 5,
    initials: "MA",
  },
  {
    name: "Lakshmi Narayanan",
    role: "Hospital Administrator",
    content:
      "Critical power backup for our hospital was handled expertly by Globe Automation. Their 3-phase UPS system has been flawless for over 3 years.",
    rating: 5,
    initials: "LN",
  },
  {
    name: "Suresh Babu",
    role: "Factory Owner, SIDCO",
    content:
      "We switched to Globe Automation for our entire power infrastructure. The savings from their energy-efficient solutions have been remarkable.",
    rating: 4,
    initials: "SB",
  },
  {
    name: "Anitha Rajan",
    role: "Homeowner, Saibaba Colony",
    content:
      "Excellent service! They installed an inverter and battery setup for our home. The team was courteous, on time, and the pricing was very fair.",
    rating: 5,
    initials: "AR",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const getVisible = () => {
    const items = [];
    for (let i = 0; i < 3; i++)
      items.push(testimonials[(current + i) % testimonials.length]);
    return items;
  };

  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50/30 to-white dark:from-black dark:via-neutral-950/30 dark:to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            What Our Clients <span className="text-primary">Say</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            Don&apos;t just take our word for it — hear from our satisfied
            clients across Coimbatore.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp">
          <div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {getVisible().map((testimonial, i) => (
              <motion.div
                key={`${testimonial.name}-${current}-${i}`}
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  delay: i * 0.1,
                  type: "spring",
                  damping: 20,
                  stiffness: 200,
                }}
                className="glass-light rounded-2xl p-8 flex flex-col group hover:bg-primary/5 transition-colors duration-300"
              >
                <Quote className="w-8 h-8 text-primary/20 mb-4" />
                <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed flex-1 mb-6">
                  &ldquo;{testimonial.content}&rdquo;
                </p>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className={`w-4 h-4 ${
                        j < testimonial.rating
                          ? "text-yellow-500 fill-yellow-500"
                          : "text-neutral-300 dark:text-neutral-600"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-white/5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center border border-primary/20">
                    <span className="text-sm font-bold text-primary">
                      {testimonial.initials}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900 dark:text-white text-sm">
                      {testimonial.name}
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() =>
                setCurrent(
                  (prev) =>
                    (prev - 1 + testimonials.length) % testimonials.length
                )
              }
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center hover:bg-primary/10 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === current
                      ? "w-6 bg-primary"
                      : "bg-neutral-300 dark:bg-neutral-600"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={() =>
                setCurrent((prev) => (prev + 1) % testimonials.length)
              }
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center hover:bg-primary/10 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
