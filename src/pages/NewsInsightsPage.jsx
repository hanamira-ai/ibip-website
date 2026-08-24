import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { newsData } from "@/data/newsData";
import { Search, Calendar, Tag, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { Link } from "react-router-dom";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

function NewsInsightsPage() {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const articles = newsData;
  
  const filteredArticles = articles.filter(article => {
  if (!article.published) return false;
    const matchesCategory = filter === 'All' || article.category === filter;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const featuredArticle = filteredArticles.find(article => article.featured);
const latestArticles = filteredArticles.filter(article => !article.featured);

  return (
    <>
      <Helmet>
        <title>News & Insights - IBIP | Latest Updates</title>
        <meta name="description" content="Stay updated with the latest news, insights, and developments from International Bintan Industrial Park." />
      </Helmet>

      <Header />
      <main>

       {/* Hero Section */}
  <section className="relative min-h-[34vh] flex items-center justify-center overflow-hidden bg-primary">

    {/* Background Layer */}
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-white/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-secondary/20 blur-3xl" />
    </div>

    {/* Hero Content */}
    <div className="container-custom relative z-10 text-center py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-primary-foreground mb-4">
          News & Insights
        </h1>

        <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
          Corporate news, strategic updates, and insights from International Bintan Industrial Park.
        </p>
      </motion.div>
    </div>

  </section>

        {/* Content Section */}
        <section className="relative section-spacing bg-background overflow-hidden">
          <div className="container-custom relative z-10">
            
            {/* Search & Filter Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-14">
              <div className="flex flex-wrap gap-2">
                {[ 'All', 'Government Relations', 'Energy', 'Sustainability' ].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                      filter === cat 
                        ? 'bg-primary text-primary-foreground shadow-md' 
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="text" 
                  placeholder="Search articles..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 bg-background border rounded-full shadow-sm focus-visible:ring-primary"
                />
              </div>
            </div>
{/* Featured News */}
<div className="mb-8">
  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
    Latest Highlight
  </p>
</div>{featuredArticle && (
  <motion.section
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="mb-16"
  >
    <div className="grid lg:grid-cols-[1.15fr_1fr] gap-0 items-stretch bg-card border border-border rounded-[32px] overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">

      {/* Image */}
      <div className="group relative h-full min-h-[340px] lg:min-h-[460px] overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/5 flex items-center justify-center">

  <img
    src={featuredArticle.featuredImage}
    alt={featuredArticle.imageAlt}
    className="w-full h-full object-contain p-4 transition-transform duration-700 group-hover:scale-[1.02]"
    onError={(e) => {
      e.currentTarget.style.display = 'none';
      e.currentTarget.nextSibling.style.display = 'flex';
    }}
  />

  <div
    style={{ display: "none" }}
    className="absolute inset-0 items-center justify-center flex-col text-center text-muted-foreground"
  >
    <ImageIcon className="w-12 h-12 mb-3 opacity-40" />
    <p className="font-medium">Featured Image</p>
    <p className="text-sm opacity-70">
      4:3 Corporate Photography
    </p>
  </div>

</div>

      {/* Content */}
      <div className="p-8 lg:p-12 flex flex-col justify-center">

        <span className="inline-flex items-center rounded-full bg-primary/10 text-primary px-4 py-1 text-xs font-semibold uppercase tracking-wider mb-5">
          Featured News
        </span>
<div className="mt-4 mb-6">
  <span className="inline-flex items-center rounded-full border border-border bg-background px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
    {featuredArticle.category}
  </span>
</div>
        <h2 className="text-3xl lg:text-5xl font-bold tracking-tight leading-tight mb-6">
          {featuredArticle.title}
        </h2>

        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground border-y border-border py-4 mb-8">

          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            {featuredArticle.date}
          </span>

          <span className="flex items-center gap-2">
            <Tag className="w-4 h-4" />
            {featuredArticle.category}
          </span>

        </div>

        <p className="text-base leading-8 text-muted-foreground mb-10">
          {featuredArticle.excerpt}
        </p>

        <Button asChild size="lg">
  <Link to={`/news/${featuredArticle.slug}`}>
    Read Full Article
    <ArrowRight className="ml-2 w-4 h-4" />
  </Link>
</Button>

      </div>

    </div>
  </motion.section>
)}
            {/* Articles Grid */}
            {latestArticles.length > 0 && (
  <>
    <div className="mb-8">
      <h2 className="text-3xl font-bold mb-2">
        Latest News
      </h2>
      <p className="text-muted-foreground">
        Explore the latest developments, strategic initiatives, and corporate updates from IBIP.
      </p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {latestArticles.map((article) => (
                  <motion.article
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={article.id}
                    className="group bg-card rounded-[28px] p-6 border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
                  >
                    <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-muted to-muted/40 mb-6">
  <img
    src={article.featuredImage}
    alt={article.imageAlt}
    className="w-full h-full object-cover"
    onError={(e) => {
      e.currentTarget.style.display = 'none';
      e.currentTarget.nextSibling.style.display = 'flex';
    }}
  />
   <div
    style={{ display: "none" }}
    className="absolute inset-0 items-center justify-center flex-col text-center text-muted-foreground"
  >
    <ImageIcon className="w-10 h-10 mb-2 opacity-40" />
    <span className="text-sm">
      Image Placeholder
    </span>
  </div>
</div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full uppercase tracking-wider flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {article.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {article.date}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold leading-snug mb-4 group-hover:text-primary transition-colors">{article.title}</h2>
                    <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">{article.excerpt}</p>
                    <Button variant="ghost" className="w-fit p-0 text-primary hover:bg-transparent">
                      Read More <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.article>
                ))}
              </AnimatePresence>
</div>
  </>
)}
            
            {filteredArticles.length === 0 && !featuredArticle && (
              <div className="text-center py-20">
                <p className="text-muted-foreground text-lg">No news articles matched your search or selected category.</p>
              </div>
            )}

          </div>
        </section>
        <div className="absolute inset-0 pointer-events-none">
  <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-primary/5 blur-3xl" />
  <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-secondary/5 blur-3xl" />
</div>
      </main>

      <Footer />
    </>
  );
}

export default NewsInsightsPage;