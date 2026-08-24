import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

function InvestmentCard({ title, description, metrics, ctaText, ctaLink, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10 hover:border-primary/30 transition-all duration-300 flex flex-col h-full"
    >
      <div className="flex items-center space-x-3 mb-4">
        <div className="p-3 bg-primary/10 rounded-xl">
          <TrendingUp className="h-6 w-6 text-primary" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">{title}</h3>
      </div>

      <p className="text-muted-foreground leading-relaxed mb-6">
        {description}
      </p>

      {metrics && metrics.length > 0 && (
        <div className="grid grid-cols-2 gap-4 mb-6">
          {metrics.map((metric, index) => (
            <div key={index} className="bg-background/50 rounded-xl p-4">
              <div className="text-2xl font-bold text-primary mb-1">
                {metric.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-auto">
        <Button
          className="btn-primary w-full rounded-xl"
          asChild
        >
          <a href={ctaLink}>{ctaText}</a>
        </Button>
      </div>
    </motion.div>
  );
}

export default InvestmentCard;