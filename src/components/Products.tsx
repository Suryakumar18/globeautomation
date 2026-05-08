"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Star } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const products = [
  {
    name: "Online UPS 10KVA",
    category: "UPS Systems",
    price: "Starting ₹45,000",
    rating: 4.9,
    description:
      "High-performance double-conversion online UPS with pure sine wave output. Ideal for servers, data centers, and critical equipment.",
    features: [
      "Double Conversion",
      "Zero Transfer Time",
      "Wide Input Range",
      "LCD Display",
      "Hot-swappable Battery",
    ],
    badge: "Best Seller",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "5KW Solar System",
    category: "Solar",
    price: "Starting ₹3,50,000",
    rating: 4.8,
    description:
      "Complete on-grid solar system with high-efficiency panels and grid-tie inverter. Reduce your electricity bills by up to 90%.",
    features: [
      "Mono PERC Panels",
      "25 Year Warranty",
      "Grid-Tie Inverter",
      "Net Metering",
      "Professional Install",
    ],
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "200Ah Tubular Battery",
    category: "Batteries",
    price: "Starting ₹16,500",
    rating: 4.7,
    description:
      "Long-lasting tall tubular battery with superior backup time. Designed for frequent power cuts and deep discharge cycles.",
    features: [
      "Tall Tubular",
      "Low Maintenance",
      "5 Year Warranty",
      "Fast Charging",
      "High Backup",
    ],
    badge: "Durable",
    image:
      "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "5KVA Servo Stabilizer",
    category: "Stabilizers",
    price: "Starting ₹8,500",
    rating: 4.8,
    description:
      "Automatic servo-controlled voltage stabilizer for precise voltage regulation. Protects AC, refrigerator, and sensitive appliances.",
    features: [
      "Servo Motor",
      "Auto Correction",
      "Wide Range",
      "MCB Protection",
      "LED Display",
    ],
    badge: "Top Rated",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "3KVA Pure Sine Wave",
    category: "Inverters",
    price: "Starting ₹12,000",
    rating: 4.9,
    description:
      "Pure sine wave inverter with intelligent battery management. Runs all appliances smoothly with noise-free operation.",
    features: [
      "Pure Sine Wave",
      "Smart Charging",
      "Overload Protection",
      "Noiseless",
      "Digital Display",
    ],
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=500&q=80",
  },
  {
    name: "Industrial UPS 100KVA",
    category: "UPS Systems",
    price: "Contact for Price",
    rating: 5.0,
    description:
      "Enterprise-grade three-phase UPS system for industrial applications. Scalable architecture with advanced monitoring.",
    features: [
      "Three Phase",
      "Scalable",
      "Remote Monitor",
      "Parallel Ready",
      "IGBT Technology",
    ],
    badge: "Enterprise",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=500&q=80",
  },
];

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "left" ? -380 : 380,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="products" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white to-neutral-50/30 dark:from-black dark:to-neutral-950/30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Our Products
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            Premium <span className="text-primary">Power Products</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            Explore our range of certified, high-performance power solutions
            from trusted manufacturers.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="fadeUp">
          <div className="flex justify-end gap-2 mb-6">
            <button
              onClick={() => scroll("left")}
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center hover:bg-primary/10 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-10 h-10 rounded-full glass-light flex items-center justify-center hover:bg-primary/10 transition-colors"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {products.map((product, i) => (
              <div
                key={product.name}
                className="min-w-[340px] max-w-[340px] snap-start"
              >
                <div
                  className="glass-light glow-border rounded-2xl h-full flex flex-col group cursor-pointer hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                  onClick={() => setSelectedProduct(i)}
                >
                  {/* Product image */}
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="340px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#111] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-xs px-3 py-1 rounded-full bg-primary/90 text-white font-medium backdrop-blur-sm">
                      {product.badge}
                    </span>
                    <div className="absolute top-3 right-3 flex items-center gap-1 text-xs text-white bg-black/40 backdrop-blur-sm rounded-full px-2 py-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                      {product.rating}
                    </div>
                  </div>

                  <div className="p-6 pt-3 flex flex-col flex-1">
                    <span className="text-xs text-primary font-medium uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mt-1 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2 flex-1">
                      {product.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-neutral-200 dark:border-white/5">
                      <span className="text-sm font-semibold text-primary">
                        {product.price}
                      </span>
                      <span className="text-xs text-neutral-500 dark:text-neutral-400 group-hover:text-primary transition-colors">
                        View Details &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Product detail modal */}
      <AnimatePresence>
        {selectedProduct !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/50 dark:bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal image */}
              <div className="relative h-52 rounded-t-3xl overflow-hidden">
                <Image
                  src={products[selectedProduct].image}
                  alt={products[selectedProduct].name}
                  fill
                  className="object-cover"
                  sizes="500px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-neutral-900 via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center hover:bg-black/50 transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                <span className="absolute top-4 left-4 text-xs px-3 py-1 rounded-full bg-primary text-white font-medium">
                  {products[selectedProduct].badge}
                </span>
              </div>

              <div className="p-8 pt-4">
                <div className="text-center mb-6">
                  <span className="text-xs text-primary font-medium uppercase tracking-wider">
                    {products[selectedProduct].category}
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">
                    {products[selectedProduct].name}
                  </h3>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    {[...Array(5)].map((_, j) => (
                      <Star
                        key={j}
                        className="w-4 h-4 text-yellow-500 fill-yellow-500"
                      />
                    ))}
                    <span className="text-sm text-neutral-500 dark:text-neutral-400 ml-2">
                      {products[selectedProduct].rating}/5
                    </span>
                  </div>
                </div>

                <p className="text-neutral-600 dark:text-neutral-400 text-center mb-6">
                  {products[selectedProduct].description}
                </p>

                <div className="flex flex-wrap gap-2 justify-center mb-8">
                  {products[selectedProduct].features.map((f) => (
                    <span
                      key={f}
                      className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/5 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-white/5"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-4">
                    {products[selectedProduct].price}
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProduct(null)}
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary hover:bg-primary-light text-white font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-primary/25 w-full"
                  >
                    Request Quotation
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
