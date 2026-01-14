import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const LightningEffect = () => {
  const [lightningBolts, setLightningBolts] = useState<{ id: number; path: string; x: number; delay: number }[]>([]);

  // Generate random lightning bolt SVG path
  const generateLightningPath = () => {
    const startX = 50;
    const startY = 0;
    let path = `M ${startX} ${startY}`;
    
    let currentX = startX;
    let currentY = startY;
    const segments = 6 + Math.floor(Math.random() * 4);
    
    for (let i = 0; i < segments; i++) {
      const nextY = currentY + 40 + Math.random() * 60;
      const nextX = currentX + (Math.random() - 0.5) * 80;
      path += ` L ${nextX} ${nextY}`;
      currentX = nextX;
      currentY = nextY;
    }
    
    return path;
  };

  useEffect(() => {
    const triggerLightning = () => {
      const numBolts = 1 + Math.floor(Math.random() * 2);
      const newBolts = [];
      
      for (let i = 0; i < numBolts; i++) {
        newBolts.push({
          id: Date.now() + i,
          path: generateLightningPath(),
          x: Math.random() * 100,
          delay: i * 0.05,
        });
      }
      
      setLightningBolts(newBolts);
      
      // Clear bolts after animation
      setTimeout(() => {
        setLightningBolts([]);
      }, 500);
    };

    // Trigger lightning at random intervals (5-12 seconds)
    const scheduleNextLightning = () => {
      const delay = 5000 + Math.random() * 7000;
      return setTimeout(() => {
        triggerLightning();
        scheduleNextLightning();
      }, delay);
    };

    // Initial lightning after 2 seconds
    const initialTimeout = setTimeout(() => {
      triggerLightning();
    }, 2000);

    const intervalTimeout = scheduleNextLightning();

    return () => {
      clearTimeout(initialTimeout);
      clearTimeout(intervalTimeout);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
      {/* Flash overlay */}
      <AnimatePresence>
        {lightningBolts.length > 0 && (
          <motion.div
            className="absolute inset-0 bg-primary/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0.1, 0.2, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, times: [0, 0.1, 0.15, 0.2, 1] }}
          />
        )}
      </AnimatePresence>

      {/* Lightning bolts */}
      <AnimatePresence>
        {lightningBolts.map((bolt) => (
          <motion.svg
            key={bolt.id}
            className="absolute h-full"
            style={{ left: `${bolt.x}%`, top: 0 }}
            viewBox="0 0 100 400"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0, 1, 0.5, 0.8, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.3,
              delay: bolt.delay,
              times: [0, 0.1, 0.15, 0.2, 1],
            }}
          >
            {/* Main bolt */}
            <motion.path
              d={bolt.path}
              fill="none"
              stroke="hsl(185, 100%, 70%)"
              strokeWidth="3"
              strokeLinecap="round"
              filter="url(#lightning-glow)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.15, delay: bolt.delay }}
            />
            {/* Bright core */}
            <motion.path
              d={bolt.path}
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.15, delay: bolt.delay }}
            />
            
            {/* Glow filter */}
            <defs>
              <filter id="lightning-glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
          </motion.svg>
        ))}
      </AnimatePresence>

      {/* Secondary smaller bolts/sparks */}
      <AnimatePresence>
        {lightningBolts.map((bolt, index) => (
          <motion.div
            key={`spark-${bolt.id}`}
            className="absolute"
            style={{ 
              left: `${bolt.x + (Math.random() - 0.5) * 20}%`, 
              top: `${20 + Math.random() * 40}%` 
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0.5, 1.5, 0.5],
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 0.3,
              delay: bolt.delay + 0.1,
            }}
          >
            <div className="w-4 h-4 bg-primary rounded-full blur-sm" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default LightningEffect;
