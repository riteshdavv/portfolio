'use client';

// =============================================================================
// CINEMATIC SECTION - Reusable Parallax Story Component
// Features scroll-linked animations with Framer Motion
// =============================================================================

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

interface CinematicSectionProps {
  imageSrc: string;
  imageAlt: string;
  headline: string;
  subheadline?: string;
  accent?: string;
  align?: 'left' | 'center' | 'right';
  overlayOpacity?: 'light' | 'medium' | 'heavy';
  children?: React.ReactNode;
}

export function CinematicSection({
  imageSrc,
  imageAlt,
  headline,
  subheadline,
  accent,
  align = 'center',
  overlayOpacity = 'medium',
  children,
}: CinematicSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, margin: '-20%' });

  // Scroll-linked parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Image parallax - moves slower than scroll
  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1]);

  // Text parallax - moves at different rate
  const textY = useTransform(scrollYProgress, [0, 1], ['20%', '-20%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  // Alignment classes
  const alignmentClasses = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  // Overlay opacity classes
  const overlayClasses = {
    light: 'bg-elysium-void/40',
    medium: 'bg-elysium-void/60',
    heavy: 'bg-elysium-void/80',
  };

  // Split headline for animated effect
  const headlineWords = headline.split(' ');
  const lastWord = headlineWords.pop();
  const firstPart = headlineWords.join(' ');

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-elysium-void"
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          quality={85}
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className={`absolute inset-0 z-[1] ${overlayClasses[overlayOpacity]}`} />

      {/* Gradient Overlays for text readability */}
      <div className="absolute inset-0 z-[2] gradient-cinematic" />

      {/* Noise Texture */}
      <div className="absolute inset-0 z-[3] noise-overlay pointer-events-none" />

      {/* Content */}
      <motion.div
        ref={textRef}
        className={`relative z-10 min-h-screen flex flex-col justify-center ${alignmentClasses[align]} px-8 md:px-16 lg:px-24`}
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className={`max-w-4xl ${align === 'center' ? 'mx-auto' : ''}`}>
          {/* Accent Text */}
          {accent && (
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="block text-elysium-text-muted text-xs md:text-sm tracking-[0.3em] uppercase mb-6"
            >
              {accent}
            </motion.span>
          )}

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="cinematic-headline mb-6"
          >
            {firstPart && (
              <span className="block text-elysium-text-secondary font-light text-[0.6em] leading-tight mb-2">
                {firstPart}
              </span>
            )}
            <span className="block text-white font-extralight">
              {lastWord}
            </span>
          </motion.h2>

          {/* Subheadline */}
          {subheadline && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-elysium-text-secondary text-lg md:text-xl font-light max-w-2xl leading-relaxed"
            >
              {subheadline}
            </motion.p>
          )}

          {/* Additional Content */}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8"
            >
              {children}
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-elysium-void to-transparent z-[4]" />
    </section>
  );
}

// =============================================================================
// VARIANT: Split Text Cinematic Section
// Two-column layout with emphasis on typography
// =============================================================================

interface SplitCinematicProps {
  imageSrc: string;
  imageAlt: string;
  smallText: string;
  largeText: string;
  overlayOpacity?: 'light' | 'medium' | 'heavy';
}

export function SplitCinematicSection({
  imageSrc,
  imageAlt,
  smallText,
  largeText,
  overlayOpacity = 'medium',
}: SplitCinematicProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(textRef, { once: true, margin: '-20%' });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05]);
  const textY = useTransform(scrollYProgress, [0, 1], ['15%', '-15%']);

  const overlayClasses = {
    light: 'bg-elysium-void/40',
    medium: 'bg-elysium-void/60',
    heavy: 'bg-elysium-void/80',
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-elysium-void"
    >
      {/* Background Image */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY, scale: imageScale }}
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          quality={85}
          className="object-cover"
          sizes="100vw"
        />
      </motion.div>

      {/* Overlays */}
      <div className={`absolute inset-0 z-[1] ${overlayClasses[overlayOpacity]}`} />
      <div className="absolute inset-0 z-[2] gradient-cinematic" />
      <div className="absolute inset-0 z-[3] noise-overlay pointer-events-none" />

      {/* Split Text Content */}
      <motion.div
        ref={textRef}
        className="relative z-10 min-h-screen flex items-center px-8 md:px-16 lg:px-24"
        style={{ y: textY }}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-end">
          {/* Left - Small Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-elysium-text-secondary text-2xl md:text-3xl lg:text-4xl font-light leading-tight tracking-wide uppercase">
              {smallText.split('\n').map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </motion.div>

          {/* Right - Large Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:text-right"
          >
            <h3 className="text-white text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-extralight tracking-[0.2em] uppercase leading-none">
              {largeText}
            </h3>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-elysium-void to-transparent z-[4]" />
    </section>
  );
}