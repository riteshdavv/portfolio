'use client';

// =============================================================================
// FAQ SECTION - Elysium Landing Page
// Expandable accordion with common questions
// =============================================================================

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

// =============================================================================
// FAQ DATA
// =============================================================================

const faqItems = [
  {
    question: 'How is this different from traditional time tracking?',
    answer:
      "Elysium doesn't track time - it tracks proof of work. We capture metadata about application usage, not screenshots or keystrokes. Our forensic approach provides verifiable audit trails that hold up in compliance reviews and legal proceedings, not productivity scores that breed distrust.",
  },
  {
    question: 'What data does Elysium actually collect?',
    answer:
      'We collect application names, window titles (with PII redaction), session durations, and timestamps. We explicitly do NOT capture: screenshots, keystroke content, screen recordings, mouse movements, or any code/document content. All metadata is cryptographically hashed for integrity verification.',
  },
  {
    question: 'Can this be deployed on-premise for air-gapped environments?',
    answer:
      'Yes. Our Forensic Suite tier includes a fully containerized Docker deployment that can run entirely within your network perimeter. Zero external dependencies once deployed. We provide installation support and ongoing maintenance guidance.',
  },
  {
    question: 'How does the blockchain hashing work?',
    answer:
      "Every 24 hours, we compute a Merkle root of all activity logs and anchor a hash to an immutable ledger. This creates a tamper-evident audit trail - any modification to historical data would break the hash chain. This is particularly valuable for regulatory compliance and legal discovery.",
  },
  {
    question: 'What compliance frameworks does Elysium support?',
    answer:
      'Our forensic logging approach supports SOC 2 Type II, ISO 27001, GDPR (with our PII redaction engine), HIPAA (with BAA), and financial services regulations including SEC Rule 17a-4. We provide compliance documentation and can work with your auditors directly.',
  },
  {
    question: 'How do you handle PII redaction?',
    answer:
      'Our agent runs a regex-based scrubber locally before any data leaves the device. It detects and masks credit card numbers, API keys, passwords, and other sensitive patterns. You can customize the redaction rules for your specific needs. Data is never persisted in raw form.',
  },
];

// =============================================================================
// FAQ ITEM COMPONENT
// =============================================================================

interface FAQItemProps {
  item: (typeof faqItems)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  isInView: boolean;
}

function FAQItem({ item, index, isOpen, onToggle, isInView }: FAQItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.05 * index }}
      className="border-b border-elysium-border"
    >
      <button
        onClick={onToggle}
        className="w-full py-6 flex items-start justify-between text-left group"
      >
        <span className="text-white text-lg font-light pr-8 group-hover:text-elysium-orange transition-colors">
          {item.question}
        </span>
        <div className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
          {isOpen ? (
            <Minus className="w-5 h-5 text-elysium-orange" />
          ) : (
            <Plus className="w-5 h-5 text-elysium-text-muted group-hover:text-elysium-orange transition-colors" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-elysium-text-secondary leading-relaxed pr-12">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// =============================================================================
// MAIN FAQ SECTION
// =============================================================================

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 md:py-32 bg-elysium-void overflow-hidden">
      <div className="absolute inset-0 bg-elysium-void" />
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      <div ref={ref} className="container-narrow relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-white text-3xl md:text-4xl font-light tracking-wide mb-4">
            Frequently Asked
            <br />
            Questions.
          </h2>
          <p className="text-elysium-text-dim text-sm">
            Still have questions?{' '}
            <a
              href="mailto:support@elysium.audit"
              className="text-elysium-orange hover:underline"
            >
              Contact our team
            </a>
          </p>
        </motion.div>

        {/* FAQ List */}
        <div className="border-t border-elysium-border">
          {faqItems.map((item, index) => (
            <FAQItem
              key={index}
              item={item}
              index={index}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}