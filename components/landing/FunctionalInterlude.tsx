'use client';

// =============================================================================
// FUNCTIONAL INTERLUDE - Container for Dashboard & Features Sections
// Dark matte background with structured content blocks
// =============================================================================

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView } from 'framer-motion';
import {
  Ghost,
  Database,
  Brain,
  History,
  ArrowRight,
  Play,
  Shield,
  Zap,
  Lock,
  FileSearch,
} from 'lucide-react';

// =============================================================================
// DASHBOARD REVEAL SECTION
// =============================================================================

export function DashboardReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="relative py-24 md:py-32 bg-elysium-void overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-elysium-void via-elysium-surface/20 to-elysium-void" />
      
      {/* Noise Texture */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div ref={ref} className="container-wide relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-elysium-text-muted text-xs tracking-[0.3em] uppercase block mb-4">
            Command Center
          </span>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-light tracking-wide mb-6">
            Structured Truth.
          </h2>
          <p className="text-elysium-text-secondary text-lg max-w-2xl mx-auto">
            Every keystroke. Every window switch. Every session. 
            Cryptographically sealed and ready for audit.
          </p>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-elysium-orange/10 via-transparent to-elysium-orange/10 blur-3xl opacity-50" />
          
          {/* Dashboard Frame */}
          <div className="relative bg-elysium-surface border border-elysium-border rounded-lg overflow-hidden shadow-2xl">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 px-4 py-3 bg-elysium-void/50 border-b border-elysium-border">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 bg-elysium-void/50 rounded text-xs text-elysium-text-dim">
                  app.elysium.audit
                </div>
              </div>
            </div>

            {/* Dashboard Image */}
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/dashboard.png"
                alt="Elysium Dashboard Interface"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </div>
          </div>

          {/* Floating Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="absolute -right-4 top-1/4 bg-elysium-surface border border-elysium-border rounded-lg p-4 shadow-xl hidden lg:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <div className="text-white text-sm font-medium">Integrity Verified</div>
                <div className="text-elysium-text-dim text-xs">SHA-256 Sealed</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <button className="btn-secondary group">
            <Play className="w-4 h-4" />
            Watch Demo
          </button>
        </motion.div>
      </div>
    </section>
  );
}

// =============================================================================
// FEATURES GRID SECTION
// =============================================================================

const features = [
  {
    icon: Ghost,
    title: 'The Ghost Agent.',
    description:
      'Silent background process. No popups. No interruptions. Captures metadata without disturbing developer flow.',
    badge: 'Core',
  },
  {
    icon: Database,
    title: 'Local First Vault.',
    description:
      'Data stored locally with end-to-end encryption. Synced when connected. Your data never touches our servers unencrypted.',
    badge: 'Security',
  },
  {
    icon: Brain,
    title: 'Smart Context Injection.',
    description:
      'AI-powered categorization of work sessions. Automatically detects deep work vs shallow tasks. No manual tagging.',
    badge: 'AI',
  },
  {
    icon: History,
    title: 'Absolute Forensic Recall.',
    description:
      'Query any moment in time. Reconstruct exactly what was happening. Court-admissible audit trails.',
    badge: 'Enterprise',
  },
];

export function FeaturesGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="relative py-24 md:py-32 bg-elysium-void overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-elysium-void" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div ref={ref} className="container-wide relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-elysium-text-muted text-xs tracking-[0.3em] uppercase block mb-4">
            Architecture
          </span>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-light tracking-wide mb-6">
            Build for Zero Latency.
          </h2>
          <p className="text-elysium-text-secondary text-lg max-w-2xl mx-auto">
            Engineered for enterprises that cannot afford data loss 
            or compliance gaps. Every component designed for reliability.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="group card-surface p-8 hover:border-elysium-orange/30 transition-all duration-500"
            >
              {/* Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs tracking-widest uppercase text-elysium-text-dim">
                  {feature.badge}
                </span>
                <ArrowRight className="w-4 h-4 text-elysium-text-dim opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Icon */}
              <div className="mb-6">
                <feature.icon className="w-8 h-8 text-elysium-text-muted group-hover:text-elysium-orange transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="text-white text-xl md:text-2xl font-light tracking-wide mb-4">
                {feature.title}
              </h3>
              <p className="text-elysium-text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// =============================================================================
// REJECTION SECTION - "We Reject the Activity Score"
// =============================================================================

const rejectionPoints = [
  {
    title: 'We track Keystrokes.',
    description: "Keystrokes are a lagging indicator of productivity. We focus on what matters: tangible output.",
    icon: Zap,
  },
  {
    title: 'Screenshots.',
    description: "Surveillance theater. Creates anxiety, invites privacy concerns, provides zero forensic value.",
    icon: FileSearch,
  },
  {
    title: 'Passive mouse tracking.',
    description: "A developer thinking is working. Mouse jiggling is not productivity measurement.",
    icon: Ghost,
  },
  {
    title: 'AI productivity score.',
    description: "Black box metrics that penalize deep work. We provide context, not judgment.",
    icon: Brain,
  },
];

export function RejectionSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="relative py-24 md:py-32 bg-elysium-void overflow-hidden">
      <div className="absolute inset-0 bg-elysium-void" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div ref={ref} className="container-wide relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-light tracking-wide mb-6">
            We reject the Activity Score.
          </h2>
          <p className="text-elysium-text-secondary text-lg max-w-3xl mx-auto">
            The old surveillance paradigm is broken. We built Elysium on the principle that 
            trust is earned through transparency, not invaded through monitoring.
          </p>
        </motion.div>

        {/* Rejection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rejectionPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="text-center p-6"
            >
              <div className="w-12 h-12 mx-auto mb-4 bg-red-500/10 rounded-full flex items-center justify-center">
                <point.icon className="w-6 h-6 text-red-400" />
              </div>
              <h3 className="text-white text-lg font-medium mb-2 line-through decoration-red-500/50">
                {point.title}
              </h3>
              <p className="text-elysium-text-dim text-sm leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* What We Do Instead */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full">
            <Shield className="w-4 h-4 text-green-400" />
            <span className="text-green-400 text-sm">
              Instead: Metadata-only logging with cryptographic integrity
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}