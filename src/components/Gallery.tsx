"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ZoomIn,
  Building2,
  Home,
  Sun,
  Cpu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const categories = [
  { id: "all", label: "All Projects", icon: null },
  { id: "commercial", label: "Commercial", icon: Building2 },
  { id: "residential", label: "Residential", icon: Home },
  { id: "solar", label: "Solar", icon: Sun },
  { id: "ups", label: "UPS Systems", icon: Cpu },
];

const projects = [
  {
    title: "50KVA UPS — KPR Textiles",
    category: "commercial",
    description:
      "Industrial 3-phase UPS installation for textile manufacturing unit.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
    size: "large" as const,
  },
  {
    title: "10KW Solar — Villa Project",
    category: "solar",
    description:
      "Rooftop solar installation for luxury villa in RS Puram.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
    size: "medium" as const,
  },
  {
    title: "Home Inverter Setup",
    category: "residential",
    description:
      "3KVA inverter with 200Ah battery for residential backup.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    size: "medium" as const,
  },
  {
    title: "Hospital Power Backup",
    category: "commercial",
    description:
      "Critical power infrastructure for multi-specialty hospital.",
    image:
      "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=600&q=80",
    size: "large" as const,
  },
  {
    title: "Solar Farm — 50KW",
    category: "solar",
    description:
      "Ground-mounted solar farm for agricultural processing unit.",
    image:
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80",
    size: "medium" as const,
  },
  {
    title: "Data Center UPS",
    category: "ups",
    description:
      "200KVA modular UPS with N+1 redundancy for data center.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    size: "medium" as const,
  },
  {
    title: "Apartment Solar — 25KW",
    category: "solar",
    description:
      "Shared rooftop solar system for 20-unit apartment complex.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80",
    size: "large" as const,
  },
  {
    title: "Factory Stabilizer Install",
    category: "commercial",
    description:
      "100KVA servo stabilizer for CNC machine shop.",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=600&q=80",
    size: "medium" as const,
  },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50/20 to-white dark:from-black dark:via-neutral-950/20 dark:to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Our Projects
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            Installation <span className="text-primary">Gallery</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            Explore our portfolio of completed installations across Coimbatore
            and Tamil Nadu.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp" className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeFilter === cat.id
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-white/10 border border-neutral-200 dark:border-transparent"
              }`}
            >
              {cat.icon && <cat.icon className="w-4 h-4" />}
              {cat.label}
            </button>
          ))}
        </ScrollReveal>

        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid group cursor-pointer"
                onClick={() =>
                  setLightbox(filtered.indexOf(project))
                }
              >
                <div
                  className={`relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/5 hover:border-primary/20 transition-all duration-300 img-card ${
                    project.size === "large"
                      ? "aspect-[4/5]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6">
                    <div className="transform group-hover:-translate-y-2 transition-transform duration-300">
                      <span className="text-xs text-primary-light font-medium uppercase tracking-wider">
                        {project.category}
                      </span>
                      <h3 className="text-lg font-bold text-white mt-1">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/70 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video">
                <Image
                  src={filtered[lightbox].image}
                  alt={filtered[lightbox].title}
                  fill
                  className="object-cover"
                  sizes="500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-neutral-900 via-transparent to-transparent" />
                <button
                  onClick={() => setLightbox(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50"
                  aria-label="Close"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>

              <div className="p-8 pt-2">
                <span className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium uppercase">
                  {filtered[lightbox].category}
                </span>
                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mt-3 mb-2">
                  {filtered[lightbox].title}
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 mb-6">
                  {filtered[lightbox].description}
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() =>
                      setLightbox(
                        (prev) =>
                          prev !== null
                            ? (prev - 1 + filtered.length) %
                              filtered.length
                            : null
                      )
                    }
                    className="flex-1 py-3 rounded-xl bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous
                  </button>
                  <button
                    onClick={() =>
                      setLightbox(
                        (prev) =>
                          prev !== null
                            ? (prev + 1) % filtered.length
                            : null
                      )
                    }
                    className="flex-1 py-3 rounded-xl bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 transition-colors flex items-center justify-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                  >
                    Next <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
