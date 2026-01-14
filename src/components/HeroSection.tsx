import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import Logo from './Logo';
import LightningEffect from './LightningEffect';
import spaceHeroBg from '@/assets/space-hero-bg.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Lightning Effect */}
      <LightningEffect />
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${spaceHeroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
      </div>

      {/* Lightning Flash Effect */}
      <motion.div
        className="absolute inset-0 bg-primary/5 z-10 pointer-events-none"
        animate={{
          opacity: [0, 0, 0.1, 0, 0.05, 0, 0, 0, 0, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatDelay: 5,
        }}
      />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        {/* Logo with glow ring */}
        <motion.div
          className="relative inline-block mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* Glow ring behind logo */}
          <motion.div
            className="absolute inset-0 -m-8 rounded-full"
            style={{
              background: 'radial-gradient(circle, hsl(185 100% 50% / 0.15) 0%, transparent 70%)',
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
          <div className="float">
            <Logo size="hero" />
          </div>
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="text-lg md:text-xl text-muted-foreground mb-8 font-medium tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Now digital marketing and about to get charged ⚡
        </motion.p>

        {/* Main Headline */}
        <motion.h1
          className="section-title text-5xl md:text-7xl lg:text-8xl mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          AI-Powered Growth Engineering
        </motion.h1>

        {/* Subtext */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 md:gap-4 text-muted-foreground text-lg md:text-xl mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <span>Automation</span>
          <span className="text-primary">•</span>
          <span>Performance Marketing</span>
          <span className="text-primary">•</span>
          <span>Branding</span>
          <span className="text-primary">•</span>
          <span>Scale</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <a href="#contact" className="btn-electric text-lg">
            Start Free Consultation
          </a>
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-neon-outline text-lg flex items-center justify-center gap-2"
          >
            <MessageCircle size={20} />
            WhatsApp Now
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2">
            <motion.div
              className="w-1.5 h-3 bg-primary rounded-full"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
