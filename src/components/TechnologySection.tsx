import { motion } from 'framer-motion';
import { 
  Brain, 
  Cpu, 
  Zap, 
  LineChart, 
  Cloud, 
  Code2, 
  MessageSquare, 
  Database 
} from 'lucide-react';

const technologies = [
  { icon: Brain, name: 'AI & Machine Learning', color: 'from-cyan-400 to-blue-500' },
  { icon: Cpu, name: 'Intelligent Automation', color: 'from-blue-400 to-indigo-500' },
  { icon: LineChart, name: 'Predictive Analytics', color: 'from-indigo-400 to-purple-500' },
  { icon: Cloud, name: 'Cloud Infrastructure', color: 'from-purple-400 to-pink-500' },
  { icon: Code2, name: 'API Integrations', color: 'from-pink-400 to-red-500' },
  { icon: MessageSquare, name: 'AI Chatbots', color: 'from-red-400 to-orange-500' },
  { icon: Database, name: 'CRM Systems', color: 'from-orange-400 to-yellow-500' },
  { icon: Zap, name: 'Real-time Processing', color: 'from-yellow-400 to-green-500' },
];

const TechnologySection = () => {
  return (
    <section id="technology" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title mb-4">Technology Stack</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Powered by the most advanced technologies in the industry
          </p>
        </motion.div>

        {/* Technology Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              className="glass-card p-6 text-center group cursor-pointer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <motion.div
                className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${tech.color} p-0.5`}
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-full h-full bg-background rounded-2xl flex items-center justify-center">
                  <tech.icon className="w-8 h-8 text-primary" />
                </div>
              </motion.div>
              <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {tech.name}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {[
            { value: '500+', label: 'Projects Delivered' },
            { value: '98%', label: 'Client Retention' },
            { value: '10x', label: 'Average ROI' },
            { value: '24/7', label: 'Support Available' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold text-electric mb-2">
                {stat.value}
              </div>
              <div className="text-muted-foreground text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologySection;
