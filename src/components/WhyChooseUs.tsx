"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import {
  ShieldCheck,
  Users,
  IndianRupee,
  Timer,
  Award,
  Leaf,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Genuine Products",
    description:
      "100% authentic products from authorized distributors with manufacturer warranty.",
  },
  {
    icon: Users,
    title: "Expert Technicians",
    description:
      "Factory-trained and certified engineers with 10+ years average experience.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description:
      "Competitive pricing with flexible payment options and no hidden charges.",
  },
  {
    icon: Timer,
    title: "Quick Service",
    description:
      "Same-day service response with 4-hour emergency breakdown support.",
  },
  {
    icon: Award,
    title: "Warranty Support",
    description:
      "Comprehensive warranty on all products with hassle-free claim process.",
  },
  {
    icon: Leaf,
    title: "Energy Efficient",
    description:
      "Solutions optimized for maximum efficiency and minimum energy waste.",
  },
];

const counters = [
  { value: 500, suffix: "+", label: "Happy Clients" },
  { value: 1000, suffix: "+", label: "Projects Completed" },
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Satisfaction Rate" },
];

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-50/30 via-white to-white dark:from-neutral-950/30 dark:via-black dark:to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            The Globe Automation{" "}
            <span className="text-primary">Advantage</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            We go beyond selling products — we deliver complete power solutions
            backed by expertise, trust, and unwavering commitment to quality.
          </p>
        </ScrollReveal>

        {/* Counters */}
        <ScrollReveal variant="scaleUp" className="mb-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {counters.map((counter) => (
              <div
                key={counter.label}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent border border-primary/10"
              >
                <div className="text-3xl sm:text-4xl font-bold text-neutral-900 dark:text-white mb-2">
                  <AnimatedCounter
                    target={counter.value}
                    suffix={counter.suffix}
                  />
                </div>
                <div className="text-sm text-neutral-500 dark:text-neutral-400">
                  {counter.label}
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Reason cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <ScrollReveal key={reason.title} variant="rotateUp">
              <div className="group h-full">
                <div className="glass-light rounded-2xl p-8 h-full hover:bg-primary/5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/20">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                      <reason.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                        {reason.title}
                      </h3>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Timeline */}
        <ScrollReveal variant="fadeUp" className="mt-20">
          <h3 className="text-2xl font-bold text-center mb-12 text-neutral-900 dark:text-white">
            Our <span className="text-primary">Journey</span>
          </h3>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent" />
            {[
              {
                year: "2009",
                title: "Founded",
                text: "Started as a small UPS service center in Coimbatore.",
              },
              {
                year: "2013",
                title: "Expansion",
                text: "Expanded to batteries, stabilizers and inverters. Opened Annur branch.",
              },
              {
                year: "2018",
                title: "Solar Division",
                text: "Launched solar energy division with 100+ residential installations.",
              },
              {
                year: "2024",
                title: "Industry Leader",
                text: "500+ clients served. Leading power solutions provider in the region.",
              },
            ].map((item, i) => (
              <div
                key={item.year}
                className={`relative pl-12 lg:pl-0 mb-12 lg:w-1/2 ${
                  i % 2 === 0
                    ? "lg:pr-12 lg:text-right"
                    : "lg:ml-auto lg:pl-12"
                }`}
              >
                <div
                  className={`absolute top-1 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center left-0 lg:left-auto ${
                    i % 2 === 0
                      ? "lg:right-[-16px]"
                      : "lg:left-[-16px]"
                  }`}
                >
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <span className="text-primary font-bold text-sm">
                  {item.year}
                </span>
                <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mt-1">
                  {item.title}
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
