'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';

export function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-screen w-full overflow-hidden bg-elysium-void">
            {/* Background Image */}
            <motion.div style={{ y }} className="absolute inset-0 z-0">
                <Image
                    src="/images/hero-astronaut.jpg"
                    alt="Astronaut in space suit looking at Earth"
                    fill
                    priority
                    quality={90}
                    className="object-cover opacity-80"
                />
            </motion.div>

            {/* Gradient Overlay */}
            <div className="absolute inset-0 z-[1] gradient-hero" />

            {/* Content */}
            <motion.div
                style={{ opacity }}
                className="relative z-10 flex h-full flex-col items-center justify-center text-center"
            >
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    className="hero-title select-none"
                >
                    ELYSIUM
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-8 text-xl font-light tracking-[0.2em] text-elysium-text-secondary uppercase"
                >
                    Forensic Operational Intelligence
                </motion.p>
            </motion.div>
        </section>
    );
}
