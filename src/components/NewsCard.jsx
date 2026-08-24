import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

function NewsCard({ title, date, category, excerpt, link, delay = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col h-full"
    >
      {/* Meta Information */}
      <div className="aspect-[4/3] rounded-2xl bg-muted overflow-hidden mb-6">
  <img
    src={article.featuredImage}
    alt={article.imageAlt}
    className="w-full h-full object-cover"
    onError={(e) => {
      e.currentTarget.style.display = 'none';
    }}
  />
</div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <time dateTime={date}>{date}</time>
        </div>
        {category && (
          <Badge variant="secondary" className="text-xs">
            <Tag className="h-3 w-3 mr-1" />
            {category}
          </Badge>
        )}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-foreground mb-3 leading-snug">
        {title}
      </h3>

      {/* Excerpt */}
      <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
        {excerpt}
      </p>

      {/* Read More Link */}
      {link && (
        <div className="mt-auto">
          <Button
            variant="ghost"
            className="text-primary hover:text-accent group p-0 h-auto"
            asChild
          >
            <a href={link}>
              Read more
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>
          </Button>
        </div>
      )}
    </motion.article>
  );
}

export default NewsCard;