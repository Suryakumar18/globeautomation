"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    title: "UPS Systems",
    description:
      "Online & offline UPS from 500VA to 500KVA for industrial, commercial and residential applications. Complete power protection solutions.",
    features: ["Online UPS", "Offline UPS", "Industrial Grade", "Rack Mount"],
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Batteries",
    description:
      "Premium quality SMF, tubular and lithium batteries from leading brands. Reliable power storage for all your backup needs.",
    features: ["SMF Batteries", "Tubular", "Lithium-Ion", "All Brands"],
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Stabilizers",
    description:
      "Servo and static voltage stabilizers for sensitive equipment protection. Automatic voltage regulation for consistent power output.",
    features: ["Servo Type", "Static", "Automatic", "Industrial"],
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Solar Systems",
    description:
      "Complete solar power solutions including panels, inverters, and installation. Harness clean energy and reduce your electricity bills.",
    features: ["On-Grid", "Off-Grid", "Hybrid", "Installation"],
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "Inverters",
    description:
      "Pure sine wave and modified sine wave inverters for seamless power backup. Home and commercial grade inverter solutions.",
    features: ["Pure Sine Wave", "Modified Wave", "Home Use", "Commercial"],
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80",
  },
  {
    title: "AMC Services",
    description:
      "Annual maintenance contracts for UPS, batteries, and power systems. Preventive maintenance and emergency breakdown support.",
    features: ["Preventive Care", "Breakdown Support", "Battery Check", "24/7"],
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50/50 to-white dark:from-black dark:via-neutral-950/50 dark:to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            Comprehensive{" "}
            <span className="text-primary">Power Solutions</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            From UPS systems to solar installations, we provide end-to-end power
            solutions tailored to your specific requirements.
          </p>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ScrollReveal key={service.title} variant="scaleUp">
              <div className="group relative rounded-2xl overflow-hidden h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative glass-light rounded-2xl h-full flex flex-col group-hover:border-primary/20 transition-colors duration-300 overflow-hidden">
                  {/* Service image */}
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-neutral-900 via-white/50 dark:via-neutral-900/50 to-transparent" />
                    <div className="absolute bottom-4 left-6">
                      <h3 className="text-xl font-bold text-neutral-900 dark:text-white">
                        {service.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 pt-2 flex flex-col flex-1">
                    <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mb-6 flex-1">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {service.features.map((f) => (
                        <span
                          key={f}
                          className="text-xs px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-white/5"
                        >
                          {f}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 text-sm text-primary font-medium group/link"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
