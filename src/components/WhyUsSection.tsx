import { motion } from 'framer-motion';
import { Target, Rocket, BarChart2, Eye, Lightbulb, Shield } from 'lucide-react';

const reasons = [
  {
    icon: Target,
    title: 'ROI-Focused',
    description: 'Every strategy is engineered for measurable returns. No vanity metrics—only real business growth.',
  },
  {
    icon: Rocket,
    title: 'Lightning Speed',
    description: 'Rapid deployment with agile methodologies. Launch campaigns in days, not months.',
  },
  {
    icon: BarChart2,
    title: 'Data-Driven',
    description: 'Decisions powered by advanced analytics and AI insights, not guesswork.',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'Real-time dashboards and detailed reports. You see exactly where every dollar goes.',
  },
  {
    icon: Lightbulb,
    title: 'Creative + Tech',
    description: 'The perfect fusion of creative excellence and technical innovation for breakthrough results.',
  },
  {
    icon: Shield,
    title: 'Enterprise Grade',
    description: 'Security-first approach with enterprise-level infrastructure and compliance standards.',
  },
];

const WhyUsSection = () => {
  return (
    <section id="why-us" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title mb-6">
              Why Choose CODE BLOODED?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              We are not just another marketing agency. We are growth engineers who blend 
              cutting-edge AI technology with proven marketing strategies to deliver 
              exceptional results at unprecedented speed.
            </p>
            <div className="glass-card p-6 inline-block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <div className="text-2xl font-display font-bold text-primary">10x Faster</div>
                  <div className="text-muted-foreground text-sm">Than traditional agencies</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                className="glass-card p-5 group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 0 20px hsl(185 100% 50% / 0.15)',
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <reason.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
