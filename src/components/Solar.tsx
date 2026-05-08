"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Sun,
  Leaf,
  TrendingDown,
  Zap,
  CloudSun,
  Battery,
  ChevronRight,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const benefits = [
  {
    icon: TrendingDown,
    title: "Save Up To 90%",
    description:
      "Dramatically reduce your monthly electricity bills with solar energy.",
  },
  {
    icon: Leaf,
    title: "Clean Energy",
    description:
      "Reduce carbon footprint and contribute to a sustainable future.",
  },
  {
    icon: Zap,
    title: "Energy Independence",
    description:
      "Generate your own power and reduce dependency on the grid.",
  },
  {
    icon: Battery,
    title: "Battery Backup",
    description:
      "Optional battery storage for uninterrupted power supply.",
  },
];

const installSteps = [
  {
    step: "01",
    title: "Site Survey",
    description: "Expert assessment of your roof and energy needs.",
  },
  {
    step: "02",
    title: "Custom Design",
    description: "Tailored solar system design for optimal output.",
  },
  {
    step: "03",
    title: "Installation",
    description: "Professional installation by certified technicians.",
  },
  {
    step: "04",
    title: "Activation",
    description: "Grid connection, testing and net metering setup.",
  },
];

export default function Solar() {
  const [monthlyBill, setMonthlyBill] = useState(5000);

  const annualSaving = Math.round(monthlyBill * 12 * 0.85);
  const systemSize = Math.max(1, Math.round((monthlyBill / 1200) * 10) / 10);

  return (
    <section id="solar" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-green-50/30 to-white dark:from-black dark:via-green-950/10 dark:to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-green-600 dark:text-green-400 text-sm font-semibold tracking-widest uppercase">
            Solar Energy
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            Switch To{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-yellow-500 dark:from-green-400 dark:to-yellow-400">
              Smart Solar Energy
            </span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            Harness the power of the sun with our premium solar installations.
            Reduce bills, increase property value, and go green.
          </p>
        </ScrollReveal>

        {/* Solar showcase image */}
        <ScrollReveal variant="scaleUp" className="mb-16">
          <div className="relative rounded-3xl overflow-hidden img-card">
            <div className="aspect-[21/9] relative">
              <Image
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=1400&q=80"
                alt="Solar panel installation at sunset"
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 lg:right-auto lg:max-w-md">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-3">
                  Professional Solar Installations
                </h3>
                <p className="text-white/80 text-sm lg:text-base mb-4">
                  From residential rooftops to commercial solar farms, we design
                  and install optimized solar systems.
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all text-sm"
                >
                  Get Solar Quote
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Benefits */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {benefits.map((benefit) => (
            <ScrollReveal key={benefit.title} variant="fadeUp">
              <div className="glass-light rounded-2xl p-6 text-center group hover:bg-green-500/5 transition-all duration-300 hover:-translate-y-1 hover:border-green-500/20 h-full">
                <div className="w-14 h-14 rounded-xl bg-green-500/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-semibold text-neutral-900 dark:text-white mb-2">
                  {benefit.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {benefit.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Calculator */}
          <ScrollReveal variant="fadeLeft">
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 border border-green-500/10 shadow-lg dark:shadow-none">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">
                  <CloudSun className="w-5 h-5 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                  Solar Savings Calculator
                </h3>
              </div>

              <div className="mb-8">
                <label className="text-sm text-neutral-600 dark:text-neutral-400 mb-3 block">
                  Your Monthly Electricity Bill (₹)
                </label>
                <input
                  type="range"
                  min={1000}
                  max={50000}
                  step={500}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none bg-neutral-200 dark:bg-neutral-800 cursor-pointer accent-green-500"
                />
                <div className="flex justify-between mt-2 text-sm">
                  <span className="text-neutral-500">₹1,000</span>
                  <span className="text-green-600 dark:text-green-400 font-semibold text-lg">
                    ₹{monthlyBill.toLocaleString()}
                  </span>
                  <span className="text-neutral-500">₹50,000</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {systemSize}kW
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    System Size
                  </div>
                </div>
                <div className="text-center p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ₹{(annualSaving / 1000).toFixed(0)}K
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    Annual Savings
                  </div>
                </div>
                <div className="text-center p-4 rounded-xl bg-green-500/5 border border-green-500/10">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {Math.round(
                      ((systemSize * 350000) / annualSaving) * 10
                    ) / 10}
                  </div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                    Payback (Yrs)
                  </div>
                </div>
              </div>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-green-500/20"
              >
                Get Free Solar Assessment
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>

          {/* Install steps */}
          <ScrollReveal variant="fadeRight">
            <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-8">
              Installation{" "}
              <span className="text-green-600 dark:text-green-400">
                Process
              </span>
            </h3>
            <div className="space-y-6">
              {installSteps.map((step) => (
                <div key={step.step} className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0 group-hover:bg-green-500/20 transition-colors">
                    <span className="text-green-600 dark:text-green-400 font-bold text-sm">
                      {step.step}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900 dark:text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 rounded-2xl bg-gradient-to-r from-green-500/10 to-yellow-500/5 border border-green-500/10">
              <div className="flex items-start gap-4">
                <Sun className="w-8 h-8 text-yellow-500 shrink-0" />
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white mb-1">
                    Government Subsidy Available
                  </h4>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">
                    Avail up to 40% subsidy on residential solar installations
                    under the PM Surya Ghar scheme. We handle all paperwork.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
