import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Target, Leaf } from 'lucide-react';
import { Button } from '@/components/ui/button';

function ProjectCard({ 
  name, 
  image, 
  overview, 
  location, 
  scope, 
  sustainabilityImpact,
  link,
  delay = 0 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      {/* Project Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
      </div>

      {/* Project Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-semibold text-foreground mb-4">{name}</h3>
        
        <p className="text-muted-foreground leading-relaxed mb-6">
          {overview}
        </p>

        <div className="space-y-4 mb-6">
          {location && (
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-medium text-foreground block">Location</span>
                <span className="text-sm text-muted-foreground">{location}</span>
              </div>
            </div>
          )}

          {scope && (
            <div className="flex items-start space-x-3">
              <Target className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-medium text-foreground block">Scope</span>
                <span className="text-sm text-muted-foreground">{scope}</span>
              </div>
            </div>
          )}

          {sustainabilityImpact && (
            <div className="flex items-start space-x-3">
              <Leaf className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
              <div>
                <span className="text-sm font-medium text-foreground block">Sustainability Impact</span>
                <span className="text-sm text-muted-foreground">{sustainabilityImpact}</span>
              </div>
            </div>
          )}
        </div>

        {link && (
          <div className="mt-auto">
            <Button
              className="btn-primary w-full rounded-xl"
              asChild
            >
              <a href={link}>View project details</a>
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default ProjectCard;