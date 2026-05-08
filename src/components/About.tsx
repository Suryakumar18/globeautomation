"use client";

import Image from "next/image";
import {
  Award,
  ShieldCheck,
  Wrench,
  Clock,
  Target,
  Eye,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const values = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description: "Only genuine, certified products from leading manufacturers.",
  },
  {
    icon: Wrench,
    title: "Expert Support",
    description: "Factory-trained engineers for installation and maintenance.",
  },
  {
    icon: Clock,
    title: "Fast Installation",
    description: "Swift project execution with minimal downtime.",
  },
  {
    icon: Award,
    title: "Trusted Service",
    description: "15+ years of proven reliability and customer satisfaction.",
  },
];

const missionVision = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To deliver reliable, energy-efficient power solutions that protect businesses and homes from power disruptions, while promoting sustainable energy adoption across Tamil Nadu.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To become South India’s most trusted power solutions provider, pioneering the transition to clean energy while maintaining unmatched service quality and customer trust.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50 to-white dark:from-black dark:via-neutral-950 dark:to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            About Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            Powering Coimbatore Since{" "}
            <span className="text-primary">2009</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg leading-relaxed">
            Globe Automation is a premier power solutions company based in
            Coimbatore, specializing in UPS systems, batteries, stabilizers,
            inverters, and solar energy installations for commercial and
            residential clients.
          </p>
        </ScrollReveal>

        {/* Main about content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Visual side with real image */}
          <ScrollReveal variant="fadeLeft" className="relative">
            <div className="relative rounded-3xl overflow-hidden">
              <div className="aspect-[4/3] relative img-card">
                <Image
                  src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=800&q=80"
                  alt="Globe Automation industrial power solutions facility"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    {[
                      { val: "500+", label: "Clients" },
                      { val: "1000+", label: "Projects" },
                      { val: "50+", label: "Team Members" },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="backdrop-blur-md bg-white/20 dark:bg-black/30 rounded-xl py-3"
                      >
                        <div className="text-xl font-bold text-white">
                          {s.val}
                        </div>
                        <div className="text-[10px] text-white/80 mt-0.5">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-primary/30 rounded-tl-3xl" />
              <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-primary/30 rounded-br-3xl" />
            </div>

            <ScrollReveal variant="fadeUp" className="absolute -bottom-6 -right-6 hidden lg:block">
              <div className="glass-light rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-neutral-900 dark:text-white">
                      Certified
                    </div>
                    <div className="text-xs text-neutral-500 dark:text-neutral-400">
                      ISO 9001:2015
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </ScrollReveal>

          {/* Text side */}
          <ScrollReveal variant="fadeRight">
            <h3 className="text-2xl lg:text-3xl font-bold mb-6 text-neutral-900 dark:text-white">
              Your Trusted Partner for{" "}
              <span className="text-primary">Power Solutions</span>
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">
              Founded in 2009, Globe Automation has grown to become one of
              Coimbatore&apos;s most trusted names in power backup and energy
              solutions. We serve industries, commercial establishments, and
              homes with a commitment to quality that&apos;s backed by genuine
              products and certified expertise.
            </p>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
              Our team of experienced engineers ensures every installation meets
              the highest standards of safety and efficiency. From small home
              inverters to large-scale industrial UPS systems and solar
              installations, we deliver solutions tailored to your specific
              needs.
            </p>

            <div className="space-y-4">
              {missionVision.map((item) => (
                <div
                  key={item.title}
                  className="glass-light rounded-xl p-5 group hover:bg-primary/5 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900 dark:text-white mb-1">
                        {item.title}
                      </h4>
                      <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>

        {/* Value cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => (
            <ScrollReveal key={item.title} variant="scaleUp">
              <div className="glass-light glow-border rounded-2xl p-6 text-center group hover:bg-primary/5 transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>
                <h4 className="font-semibold text-neutral-900 dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  {item.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
