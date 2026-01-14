import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
}

const Logo = ({ size = 'md' }: LogoProps) => {
  const sizes = {
    sm: { text: 'text-xl', icon: 16, gap: 'gap-1' },
    md: { text: 'text-2xl', icon: 20, gap: 'gap-2' },
    lg: { text: 'text-4xl', icon: 28, gap: 'gap-2' },
    hero: { text: 'text-5xl md:text-7xl', icon: 48, gap: 'gap-3' },
  };

  const config = sizes[size];

  return (
    <motion.div
      className={`flex items-center ${config.gap} font-display font-bold tracking-wider`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <span className={`${config.text} text-foreground`}>CODE</span>
      <motion.div
        className="relative"
        animate={{ 
          filter: [
            'drop-shadow(0 0 10px hsl(185 100% 50% / 0.5))',
            'drop-shadow(0 0 20px hsl(185 100% 50% / 0.8))',
            'drop-shadow(0 0 10px hsl(185 100% 50% / 0.5))',
          ]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Zap 
          size={config.icon} 
          className="text-primary fill-primary"
        />
      </motion.div>
      <span className={`${config.text} text-primary`}>BLOODED</span>
    </motion.div>
  );
};

export default Logo;
