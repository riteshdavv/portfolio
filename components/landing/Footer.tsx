'use client';

// =============================================================================
// FOOTER SECTION - Elysium Landing Page
// Final CTA, navigation links, and brand closure
// =============================================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Shield, ArrowRight, Github, Twitter, Linkedin, Mail } from 'lucide-react';

// =============================================================================
// FOOTER CTA SECTION
// =============================================================================

export function FooterCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="relative py-24 md:py-32 bg-elysium-void overflow-hidden">
      <div className="absolute inset-0 bg-elysium-void" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div ref={ref} className="container-wide relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="text-white text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6">
            Initiate Forensic Audit.
          </h2>
          <p className="text-elysium-text-secondary text-lg mb-10">
            Start your 7-day trial today. No credit card required.
            Full forensic capabilities from day one.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="btn-primary group text-base px-8 py-4">
              Start Free Trial
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="btn-secondary text-base px-8 py-4">
              Schedule Demo
            </button>
          </div>

          {/* Platform Badges */}
          <div className="mt-12 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-elysium-surface/50 rounded border border-elysium-border">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <span className="text-elysium-text-dim text-xs">Google Cloud</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-elysium-surface/50 rounded border border-elysium-border">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.527.099C6.955-.744.942 3.9.099 10.473c-.843 6.572 3.8 12.584 10.373 13.428 6.573.843 12.587-3.801 13.428-10.374C24.744 6.955 20.101.943 13.527.099zm2.471 7.485a.855.855 0 0 0-.593.25l-4.453 4.453-.307-.307-.643-.643c4.389-4.376 5.18-4.418 5.996-3.753zm-4.863 4.861l4.44-4.44a.62.62 0 1 1 .847.903l-4.699 4.125-.588-.588zm.33.694l-1.1.238a.06.06 0 0 1-.067-.067l.238-1.1zm-2.803-.459l1.172-1.172.879.879-1.979.428a.074.074 0 0 1-.072-.135z" />
              </svg>
              <span className="text-elysium-text-dim text-xs">SOC 2 Certified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// =============================================================================
// MAIN FOOTER
// =============================================================================

const footerLinks = {
  product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Security', href: '#security' },
    { label: 'Documentation', href: '#docs' },
  ],
  company: [
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '#blog' },
    { label: 'Careers', href: '#careers' },
    { label: 'Contact', href: '#contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#privacy' },
    { label: 'Terms of Service', href: '#terms' },
    { label: 'Security', href: '#security' },
    { label: 'Compliance', href: '#compliance' },
  ],
};

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Mail, href: '#', label: 'Email' },
];

export function Footer() {
  return (
    <footer className="relative bg-elysium-void border-t border-elysium-border">
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div className="container-wide relative z-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-elysium-orange rounded flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-white font-medium tracking-widest text-lg uppercase">
                Elysium
              </span>
            </div>
            <p className="text-elysium-text-dim text-sm leading-relaxed max-w-sm mb-6">
              Forensic operational intelligence for enterprises that demand 
              proof of work, not surveillance theater.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-elysium-surface border border-elysium-border rounded flex items-center justify-center text-elysium-text-dim hover:text-white hover:border-elysium-orange/50 transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-widest uppercase mb-6">
              Product
            </h4>
            <ul className="space-y-4">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-elysium-text-dim text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-widest uppercase mb-6">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-elysium-text-dim text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-white text-sm font-medium tracking-widest uppercase mb-6">
              Legal
            </h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-elysium-text-dim text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-elysium-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-elysium-text-dim text-xs">
            © {new Date().getFullYear()} Elysium Forensics. All rights reserved.
          </p>
          <p className="text-elysium-text-dim text-xs">
            Designed for those who demand proof, not promises.
          </p>
        </div>
      </div>
    </footer>
  );
}