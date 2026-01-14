import { motion } from 'framer-motion';
import { Linkedin, Instagram } from 'lucide-react';

const founders = [
  {
    name: 'Viddhesh Shukla',
    role: 'Co-Founder & Growth Architect',
    bio: 'Visionary strategist with 10+ years of experience in scaling startups and enterprises through data-driven growth engineering.',
    image: 'VS',
    linkedin: 'https://www.linkedin.com/in/viddhesh-shukla-333182278?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', // 🔁 change if needed
    instagram: 'https://www.instagram.com/codebloodedd',    // 🔁 change if needed
  },
  {
    name: 'Pulkit Soni',
    role: 'Co-Founder & Marketing Technologist',
    bio: 'Technical marketing expert specializing in AI automation, performance systems, and cutting-edge martech solutions.',
    image: 'PS',
    linkedin: 'https://www.linkedin.com/in/pulkit-soni-496074325?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',    // 🔁 change if needed
    instagram: 'https://www.instagram.com/ur_shreyy',     // 🔁 change if needed
  },
];

const FoundersSection = () => {
  return (
    <section id="founders" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title mb-4">Meet the Founders</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            The minds behind CODE BLOODED&apos;s vision and innovation
          </p>
        </motion.div>

        {/* Founders Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              className="glass-card p-8 text-center group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{
                boxShadow: '0 0 40px hsl(185 100% 50% / 0.2)',
              }}
            >
              {/* Avatar */}
              <motion.div
                className="relative w-32 h-32 mx-auto mb-6"
                whileHover={{ scale: 1.05 }}
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-secondary opacity-20 blur-xl" />
                <div className="relative w-full h-full rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 flex items-center justify-center">
                  <span className="text-4xl font-display font-bold text-primary">
                    {founder.image}
                  </span>
                </div>

                {/* Animated ring */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-primary/30"
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              </motion.div>

              {/* Info */}
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                {founder.name}
              </h3>
              <p className="text-primary font-medium mb-4">{founder.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {founder.bio}
              </p>

              {/* Social Links */}
              <div className="flex justify-center gap-4">
                <motion.a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </motion.a>

                <motion.a
                  href={founder.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400 hover:bg-pink-500 hover:text-white transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoundersSection;
