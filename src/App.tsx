import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { LoadingScreen } from './components/LoadingScreen';
import { MarqueeStrip } from './components/MarqueeStrip';
import { Navbar } from './components/Navbar';
import { ParticlesCanvas } from './components/ParticlesCanvas';
import { ReflectionSection } from './components/ReflectionSection';
import { RoadmapSection } from './components/RoadmapSection';
import { WorksSection } from './components/WorksSection';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const handleLoadingComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  const showNotification = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050203] text-[#F7F3EA]">
        {/* Initial Imperial Seal Loading Screen */}
        {!loaded && <LoadingScreen onComplete={handleLoadingComplete} />}

        {/* Ambient Golden Chi & Crimson Ember Particles */}
        <ParticlesCanvas />

        {/* Desktop Dual-Layer Custom Imperial Cursor */}
        <CustomCursor />

        {/* Fixed 3-Zone Navigation Bar with Scroll Progress Line */}
        <Navbar />

        <main>
          <HeroSection />
          <MarqueeStrip />
          <WorksSection />
          <RoadmapSection />
          <JourneySection />
          <ReflectionSection />
          <EducationSection />
          <AchievementsSection />
          <ContactSection onNotify={showNotification} />
        </main>

        <Footer />

        {/* Subtle Non-Blocking Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key="toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              className="fixed right-6 bottom-6 z-[110] flex max-w-sm items-center gap-2.5 border border-[#FF2436]/60 bg-[#0D0406]/95 px-4 py-3 text-xs font-medium text-[#F7F3EA] shadow-[0_12px_32px_rgba(0,0,0,0.85),0_0_20px_rgba(255,36,54,0.22)] backdrop-blur-md"
            >
              <Check className="h-4 w-4 shrink-0 text-[#FFE07D]" aria-hidden="true" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
