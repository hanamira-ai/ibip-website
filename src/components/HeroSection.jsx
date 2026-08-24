import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

function HeroSection({ 
  backgroundImage, 
  title, 
  subtitle, 
  primaryCta, 
  secondaryCta,
  height = 'min-h-[600px]'
}) {
  return (
    <section className={`relative ${height} flex items-center justify-center overflow-hidden`}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={backgroundImage}
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="text-primary-foreground">
            {title}
          </h1>
          
          {subtitle && (
            <p className="text-xl md:text-2xl text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto">
              {subtitle}
            </p>
          )}

          {(primaryCta || secondaryCta) && (
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              {primaryCta && (
                <Button
                  size="lg"
                  className="btn-accent text-base px-8 py-6 rounded-xl"
                  onClick={primaryCta.onClick}
                  asChild={primaryCta.href ? true : false}
                >
                  {primaryCta.href ? (
                    <a href={primaryCta.href}>
                      {primaryCta.text}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </a>
                  ) : (
                    <>
                      {primaryCta.text}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              )}
              
              {secondaryCta && (
                <Button
                  size="lg"
                  variant="outline"
                  className="text-base px-8 py-6 rounded-xl bg-background/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-background/20"
                  onClick={secondaryCta.onClick}
                  asChild={secondaryCta.href ? true : false}
                >
                  {secondaryCta.href ? (
                    <a href={secondaryCta.href}>{secondaryCta.text}</a>
                  ) : (
                    secondaryCta.text
                  )}
                </Button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;