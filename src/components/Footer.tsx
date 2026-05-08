"use client";

import { Zap, Phone, Mail, MapPin, ArrowUp } from "lucide-react";

function FacebookIcon({ className }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>);
}
function InstagramIcon({ className }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>);
}
function LinkedinIcon({ className }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>);
}
function YoutubeIcon({ className }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" /><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="white" /></svg>);
}

const services = ["UPS Systems", "Batteries", "Stabilizers", "Solar Systems", "Inverters", "AMC Services", "Power Backup", "Installation"];
const quickLinks = [
  { name: "Home", href: "#home" }, { name: "About Us", href: "#about" }, { name: "Services", href: "#services" },
  { name: "Products", href: "#products" }, { name: "Solar Energy", href: "#solar" }, { name: "Projects", href: "#projects" }, { name: "Contact", href: "#contact" },
];
const socials = [
  { icon: FacebookIcon, href: "#", label: "Facebook" }, { icon: InstagramIcon, href: "#", label: "Instagram" },
  { icon: LinkedinIcon, href: "#", label: "LinkedIn" }, { icon: YoutubeIcon, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="relative bg-neutral-100 dark:bg-neutral-950 border-t border-neutral-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center"><Zap className="w-5 h-5 text-white" /></div>
              <div>
                <span className="text-lg font-bold text-neutral-900 dark:text-white">Globe</span>
                <span className="text-lg font-bold text-primary"> Automation</span>
              </div>
            </a>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-6">Your trusted partner for UPS, battery, stabilizer, inverter and solar power solutions in Coimbatore and across Tamil Nadu.</p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="w-10 h-10 rounded-lg bg-neutral-200 dark:bg-white/5 flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors text-neutral-500 dark:text-neutral-400">
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (<li key={link.name}><a href={link.href} className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary transition-colors">{link.name}</a></li>))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (<li key={service}><a href="#services" className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary transition-colors">{service}</a></li>))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-neutral-900 dark:text-white uppercase tracking-wider mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li><a href="tel:+914224972301" className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary transition-colors"><Phone className="w-4 h-4 mt-0.5 shrink-0" /><span>+91 422 4972301<br />+91 96882 33055</span></a></li>
              <li><a href="mailto:globeautomation@gmail.com" className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary transition-colors"><Mail className="w-4 h-4 mt-0.5 shrink-0" />globeautomation@gmail.com</a></li>
              <li className="flex items-start gap-3 text-sm text-neutral-600 dark:text-neutral-400"><MapPin className="w-4 h-4 mt-0.5 shrink-0" /><span>Coimbatore & Annur,<br />Tamil Nadu, India</span></li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-neutral-200/50 dark:bg-white/5 border border-neutral-200 dark:border-white/5">
              <h5 className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider mb-2">Business Hours</h5>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">Mon – Sat: 9:00 AM – 7:00 PM<br />Sunday: Emergency Service Only</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-200 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-neutral-500">&copy; {new Date().getFullYear()} Globe Automation. All rights reserved.</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Back to top">
            <ArrowUp className="w-4 h-4 text-primary" />
          </button>
        </div>
      </div>
    </footer>
  );
}
