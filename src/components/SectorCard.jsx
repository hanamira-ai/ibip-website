import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

function SectorCard({ icon: Icon, name, description, benefits, link, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      <div className="flex items-center space-x-4 mb-6">
        <div className="p-4 bg-primary/10 rounded-xl">
          <Icon className="h-8 w-8 text-primary" />
        </div>
        <h3 className="text-2xl font-semibold text-foreground">{name}</h3>
      </div>

      <p className="text-muted-foreground leading-relaxed mb-6">
        {description}
      </p>

      {benefits && benefits.length > 0 && (
        <div className="space-y-3 mb-6 flex-grow">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-3">
              <CheckCircle2 className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
              <span className="text-sm text-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      )}

      {link && (
        <div className="mt-auto">
          <Button
            variant="ghost"
            className="text-primary hover:text-accent group p-0 h-auto"
            asChild
          >
            <a href={link}>
              Learn more
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </Button>
        </div>
      )}
    </motion.div>
  );
}

export default SectorCard;