'use client';

// =============================================================================
// PRICING SECTION - Elysium Landing Page
// 3-tier pricing with featured card and System Expansions add-ons
// =============================================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Check,
  ArrowRight,
  Building2,
  Shield,
  Server,
  FileText,
  Lock,
  Cpu,
  Network,
  Briefcase,
} from 'lucide-react';

// =============================================================================
// PRICING TIERS DATA
// =============================================================================

const pricingTiers = [
  {
    name: 'The Academy Trial',
    subtitle: 'For evaluation',
    price: '$0',
    period: '/week',
    description: 'Experience full forensic capabilities for 7 days. No credit card required.',
    features: [
      'Full dashboard access',
      'Up to 5 team members',
      'Basic activity logging',
      '7-day data retention',
      'Email support',
    ],
    cta: 'Start Free Trial',
    variant: 'secondary' as const,
  },
  {
    name: 'Standard License',
    subtitle: 'For Agencies',
    price: '$15,000',
    period: 'setup + $2k/mo',
    description: 'Complete forensic suite for marketing and design agencies requiring proof of work.',
    features: [
      'Everything in Trial',
      'Unlimited team members',
      'Advanced analytics',
      '90-day data retention',
      'Slack integration',
      'Priority support',
      'Custom branding',
    ],
    cta: 'Contact Sales',
    variant: 'secondary' as const,
  },
  {
    name: 'Forensic Suite',
    subtitle: 'For Banks & Enterprise',
    price: '$25,000',
    period: 'setup + $3.5k/mo',
    description: 'On-premise deployment with blockchain hashing for regulated industries.',
    features: [
      'Everything in Standard',
      'On-premise deployment',
      'Blockchain log hashing',
      'PII redaction engine',
      'Unlimited retention',
      'SOC 2 compliance pack',
      'Dedicated CSM',
      'SLA guarantee',
    ],
    cta: 'Request Demo',
    variant: 'primary' as const,
    featured: true,
  },
];

// =============================================================================
// SYSTEM EXPANSIONS (ADD-ONS)
// =============================================================================

const addOns = [
  {
    icon: FileText,
    name: 'Legal Export Pack',
    description: 'Court-admissible JSON/PDF exports with chain of custody documentation.',
    price: '+$500/mo',
  },
  {
    icon: Server,
    name: 'On-Premise Deployment',
    description: 'Docker-based self-hosted solution for air-gapped environments.',
    price: '+$5k setup',
  },
  {
    icon: Network,
    name: 'Realtime Integration',
    description: 'Webhook streams for SIEM systems. Splunk, DataDog, custom endpoints.',
    price: '+$300/mo',
  },
  {
    icon: Briefcase,
    name: 'Sentinel Mode',
    description: 'Manual weekly sign-off workflow for agency owners. Full accountability chain.',
    price: '+$200/mo',
  },
];

// =============================================================================
// PRICING CARD COMPONENT
// =============================================================================

interface PricingCardProps {
  tier: (typeof pricingTiers)[0];
  index: number;
  isInView: boolean;
}

function PricingCard({ tier, index, isInView }: PricingCardProps) {
  const cardClasses = tier.featured
    ? 'card-featured relative'
    : 'card-surface';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      className={`${cardClasses} p-8 flex flex-col h-full`}
    >
      {/* Featured Badge */}
      {tier.featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1 bg-elysium-orange text-white text-xs tracking-widest uppercase rounded-full">
            Recommended
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          {tier.featured ? (
            <Shield className="w-5 h-5 text-elysium-orange" />
          ) : (
            <Building2 className="w-5 h-5 text-elysium-text-muted" />
          )}
          <span className="text-elysium-text-dim text-xs tracking-widest uppercase">
            {tier.subtitle}
          </span>
        </div>
        <h3 className="text-white text-xl font-medium tracking-wide">
          {tier.name}
        </h3>
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          <span className="text-white text-4xl font-light tracking-tight">
            {tier.price}
          </span>
          <span className="text-elysium-text-dim text-sm">
            {tier.period}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-elysium-text-secondary text-sm mb-8 leading-relaxed">
        {tier.description}
      </p>

      {/* Features */}
      <ul className="space-y-3 mb-8 flex-1">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check
              className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                tier.featured ? 'text-elysium-orange' : 'text-green-500'
              }`}
            />
            <span className="text-elysium-text-secondary text-sm">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className={`w-full group ${
          tier.variant === 'primary' ? 'btn-primary' : 'btn-secondary'
        }`}
      >
        {tier.cta}
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    </motion.div>
  );
}

// =============================================================================
// ADD-ON CARD COMPONENT
// =============================================================================

interface AddOnCardProps {
  addon: (typeof addOns)[0];
  index: number;
  isInView: boolean;
}

function AddOnCard({ addon, index, isInView }: AddOnCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.05 * index }}
      className="group card-surface p-6 hover:border-elysium-orange/30 transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-elysium-void rounded flex items-center justify-center flex-shrink-0 group-hover:bg-elysium-orange/10 transition-colors">
          <addon.icon className="w-5 h-5 text-elysium-text-muted group-hover:text-elysium-orange transition-colors" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-white text-sm font-medium">{addon.name}</h4>
            <span className="text-elysium-orange text-xs font-medium">
              {addon.price}
            </span>
          </div>
          <p className="text-elysium-text-dim text-xs leading-relaxed">
            {addon.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// =============================================================================
// MAIN PRICING SECTION
// =============================================================================

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <section className="relative py-24 md:py-32 bg-elysium-void overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-elysium-void via-elysium-surface/10 to-elysium-void" />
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
            Investment
          </span>
          <h2 className="text-white text-3xl md:text-4xl lg:text-5xl font-light tracking-wide mb-6">
            Select Deployment Tier.
          </h2>
          <p className="text-elysium-text-secondary text-lg max-w-2xl mx-auto">
            Choose the configuration that matches your compliance requirements. 
            All tiers include core forensic capabilities.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {pricingTiers.map((tier, index) => (
            <PricingCard
              key={tier.name}
              tier={tier}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* System Expansions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-8"
        >
          <h3 className="text-white text-xl font-light tracking-wide text-center mb-8">
            System Expansions{' '}
            <span className="text-elysium-text-dim">(Add-ons)</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {addOns.map((addon, index) => (
              <AddOnCard
                key={addon.name}
                addon={addon}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>
        </motion.div>

        {/* Enterprise CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-elysium-text-dim text-sm mb-4">
            Need a custom configuration for your organization?
          </p>
          <button className="btn-secondary">
            <Lock className="w-4 h-4" />
            Request Custom Deployment
          </button>
        </motion.div>
      </div>
    </section>
  );
}