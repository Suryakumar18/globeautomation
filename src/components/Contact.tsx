"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+91 422 4972301", "+91 96882 33055"],
    action: "tel:+919688233055",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["globeautomation@gmail.com"],
    action: "mailto:globeautomation@gmail.com",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    lines: ["Coimbatore & Annur", "Tamil Nadu, India"],
    action: null,
  },
  {
    icon: Clock,
    title: "Business Hours",
    lines: ["Mon–Sat: 9:00 AM – 7:00 PM", "Sun: Emergency Only"],
    action: null,
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setFormData({ name: "", phone: "", email: "", service: "", message: "" });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-neutral-50/30 to-neutral-100 dark:from-black dark:via-neutral-950/30 dark:to-neutral-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <ScrollReveal variant="fadeUp" className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">
            Contact Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 dark:text-white">
            Get Your Free{" "}
            <span className="text-primary">Consultation</span>
          </h2>
          <p className="mt-6 text-neutral-600 dark:text-neutral-400 text-lg">
            Ready to power up? Get in touch with our team for a free site
            assessment and customized quotation.
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <ScrollReveal variant="fadeLeft" className="lg:col-span-2">
            <div className="space-y-4">
              {contactInfo.map((info) => (
                <div key={info.title}>
                  {info.action ? (
                    <a href={info.action} className="block">
                      <ContactCard info={info} />
                    </a>
                  ) : (
                    <ContactCard info={info} />
                  )}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <a
                  href="tel:+919688233055"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-primary hover:bg-primary-light text-white font-semibold rounded-xl transition-all text-sm"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
                <a
                  href="https://wa.me/919688233055"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-all text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Form */}
          <ScrollReveal variant="fadeRight" className="lg:col-span-3">
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-8 border border-neutral-200 dark:border-white/10 shadow-lg dark:shadow-none">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-neutral-900 dark:text-white mb-2">
                    Thank You!
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400">
                    We&apos;ve received your inquiry. Our team will contact
                    you within 2 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-sm text-neutral-600 dark:text-neutral-400 mb-2 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="text-sm text-neutral-600 dark:text-neutral-400 mb-2 block">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-neutral-600 dark:text-neutral-400 mb-2 block">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-neutral-600 dark:text-neutral-400 mb-2 block">
                      Service Required *
                    </label>
                    <select
                      required
                      value={formData.service}
                      onChange={(e) =>
                        setFormData({ ...formData, service: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all appearance-none"
                    >
                      <option value="" className="bg-white dark:bg-neutral-900">
                        Select a service
                      </option>
                      <option
                        value="ups"
                        className="bg-white dark:bg-neutral-900"
                      >
                        UPS Systems
                      </option>
                      <option
                        value="battery"
                        className="bg-white dark:bg-neutral-900"
                      >
                        Batteries
                      </option>
                      <option
                        value="stabilizer"
                        className="bg-white dark:bg-neutral-900"
                      >
                        Stabilizers
                      </option>
                      <option
                        value="solar"
                        className="bg-white dark:bg-neutral-900"
                      >
                        Solar Systems
                      </option>
                      <option
                        value="inverter"
                        className="bg-white dark:bg-neutral-900"
                      >
                        Inverters
                      </option>
                      <option
                        value="amc"
                        className="bg-white dark:bg-neutral-900"
                      >
                        AMC / Maintenance
                      </option>
                      <option
                        value="other"
                        className="bg-white dark:bg-neutral-900"
                      >
                        Other
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm text-neutral-600 dark:text-neutral-400 mb-2 block">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-neutral-200 dark:border-white/10 text-neutral-900 dark:text-white placeholder-neutral-400 dark:placeholder-neutral-600 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
                      placeholder="Tell us about your power requirements..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-light text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-2xl hover:shadow-primary/25 hover:-translate-y-0.5"
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Map */}
        <ScrollReveal variant="scaleUp" className="mt-16">
          <div className="rounded-3xl overflow-hidden border border-neutral-200 dark:border-white/5">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d250536.20029624997!2d76.83561798984379!3d11.016844700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859af2f461b59%3A0x5e6e1f3e4a0b0fa1!2sCoimbatore%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Globe Automation Location"
              className="dark:invert dark:hue-rotate-180"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function ContactCard({
  info,
}: {
  info: (typeof contactInfo)[number];
}) {
  return (
    <div className="glass-light rounded-xl p-5 group hover:bg-primary/5 transition-colors duration-300">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
          <info.icon className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h4 className="font-semibold text-neutral-900 dark:text-white text-sm mb-1">
            {info.title}
          </h4>
          {info.lines.map((line) => (
            <p
              key={line}
              className="text-sm text-neutral-600 dark:text-neutral-400"
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
