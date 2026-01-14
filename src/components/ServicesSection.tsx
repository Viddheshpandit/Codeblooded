import { motion } from 'framer-motion';
import { 
  Bot, 
  TrendingUp, 
  Search, 
  Users, 
  Workflow, 
  BarChart3, 
  Palette, 
  Globe 
} from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'AI Automation',
    description: 'Intelligent workflows that scale your operations with machine learning and smart automation.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Ads',
    description: 'Data-driven campaigns across Google, Meta, and emerging platforms for maximum ROI.',
  },
  {
    icon: Search,
    title: 'SEO Mastery',
    description: 'Technical and content SEO that dominates search rankings with AI-powered insights.',
  },
  {
    icon: Users,
    title: 'Social Growth',
    description: 'Viral content strategies and community building across all major platforms.',
  },
  {
    icon: Workflow,
    title: 'Marketing Funnels',
    description: 'End-to-end funnel architecture that converts visitors into loyal customers.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Real-time dashboards and predictive analytics for data-driven decisions.',
  },
  {
    icon: Palette,
    title: 'Brand Identity',
    description: 'Premium visual systems that differentiate and elevate your market position.',
  },
  {
    icon: Globe,
    title: 'Web Development',
    description: 'High-performance websites and web apps built for conversion and scale.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title mb-4">Our Services</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive digital solutions powered by cutting-edge AI technology
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="glass-card p-6 group cursor-pointer transition-all duration-500 hover:scale-105"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{
                boxShadow: '0 0 30px hsl(185 100% 50% / 0.2), 0 0 60px hsl(185 100% 50% / 0.1)',
              }}
            >
              <div className="relative mb-4">
                <motion.div
                  className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <service.icon className="w-7 h-7 text-primary" />
                </motion.div>
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
