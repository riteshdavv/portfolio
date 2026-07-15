// =============================================================================
// ELYSIUM LANDING PAGE - Main Page Component
// Next.js 14 App Router Entry Point
// Aesthetic: Industrial Sci-Fi / Interstellar - Dark, Cinematic, Forensic
// =============================================================================

import {
    Hero,
    CinematicSection,
    SplitCinematicSection,
    DashboardReveal,
    FeaturesGrid,
    RejectionSection,
    Pricing,
    FAQ,
    FooterCTA,
    Footer,
} from '@/components/landing';

export default function ElysiumLandingPage() {
    return (
        <main className="bg-elysium-void min-h-screen">
            {/* =================================================================
          SECTION 1: HERO
          Full-screen astronaut with "ELYSIUM" background text
          ================================================================= */}
            <Hero />

            {/* =================================================================
          SECTION 2: CINEMATIC - CORNFIELD
          "Data Entropy is Consuming Your Focus"
          ================================================================= */}
            <SplitCinematicSection
                imageSrc="/images/cornfield.jpg"
                imageAlt="Golden cornfield stretching to the horizon"
                smallText="DATA ENTROPY
IS CONSUMING YOUR"
                largeText="FOCUS."
                overlayOpacity="medium"
            />

            {/* =================================================================
          SECTION 3: DASHBOARD REVEAL
          "Structured Truth" - Dashboard preview with browser chrome
          ================================================================= */}
            <DashboardReveal />

            {/* =================================================================
          SECTION 4: CINEMATIC - MILLER PLANET
          "Every Hour Lost is Gone Forever"
          ================================================================= */}
            <SplitCinematicSection
                imageSrc="/images/miller.png"
                imageAlt="Astronaut on a desolate water planet"
                smallText="EVERY HOUR LOST
IS GONE"
                largeText="FOREVER."
                overlayOpacity="medium"
            />

            {/* =================================================================
          SECTION 5: FEATURES GRID
          "Build for Zero Latency" - 4 feature cards
          ================================================================= */}
            <FeaturesGrid />

            {/* =================================================================
          SECTION 6: CINEMATIC - MANN PLANET
          "Traditional Methods are Frozen in the Past"
          ================================================================= */}
            <SplitCinematicSection
                imageSrc="/images/mann.png"
                imageAlt="Frozen desolate landscape"
                smallText="TRADITIONAL METHODS
ARE FROZEN"
                largeText="IN THE PAST."
                overlayOpacity="heavy"
            />

            {/* =================================================================
          SECTION 7: REJECTION SECTION
          "We Reject the Activity Score"
          ================================================================= */}
            <RejectionSection />

            {/* =================================================================
          SECTION 8: CINEMATIC - TESSERACT
          "See the Hidden Dimension"
          ================================================================= */}
            <CinematicSection
                imageSrc="/images/tesseract.png"
                imageAlt="The tesseract - infinite dimensions of time"
                headline="SEE THE HIDDEN DIMENSION."
                subheadline="Every second of work exists in a dimension you can navigate. Query any moment. Reconstruct any session. Prove any claim."
                accent="Beyond Surveillance"
                align="center"
                overlayOpacity="heavy"
            />

            {/* =================================================================
          SECTION 9: PRICING
          3-tier pricing + System Expansions add-ons
          ================================================================= */}
            <Pricing />

            {/* =================================================================
          SECTION 10: CINEMATIC - STATION
          "Engineered for Total Recall"
          ================================================================= */}
            <CinematicSection
                imageSrc="/images/station.png"
                imageAlt="Space station orbiting Saturn"
                headline="ENGINEERED FOR TOTAL RECALL."
                subheadline="Built by engineers who understand that compliance isn't optional, and trust is earned through transparency."
                accent="Our Promise"
                align="center"
                overlayOpacity="medium"
            />

            {/* =================================================================
          SECTION 11: FAQ
          Frequently Asked Questions accordion
          ================================================================= */}
            <FAQ />

            {/* =================================================================
          SECTION 12: FOOTER CTA
          "Initiate Forensic Audit" - Final call to action
          ================================================================= */}
            <FooterCTA />

            {/* =================================================================
          SECTION 13: FOOTER
          Navigation, social links, legal
          ================================================================= */}
            <Footer />
        </main>
    );
}