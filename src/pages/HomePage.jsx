import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { companyData } from "@/data/companyData";

import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf, Zap, Server, ShieldCheck, Award, MapPin, Building2, Globe, Cpu, Fish, Truck } from 'lucide-react';
import logoIBIP from '@/assets/logo/logo-ibip.png';

function HomePage() {
  return <>
      <Helmet>
  <title>{companyData.seo.title}</title>

  <meta
    name="description"
    content={companyData.seo.description}
  />

  <meta
    name="keywords"
    content={companyData.seo.keywords.join(", ")}
  />

  <meta
    name="author"
    content={companyData.seo.author}
  />

  <meta
    name="robots"
    content={companyData.seo.robots}
  />

  <link
    rel="canonical"
    href={companyData.seo.canonical}
  />
</Helmet>

      <Header />

      <main>
        {/* Hero Section */}
<section className="relative min-h-[90dvh] flex items-center justify-center overflow-hidden bg-foreground">

  {/* Background Image */}
  <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
    <img
      src="https://horizons-cdn.hostinger.com/5c72d06c-a132-4a41-b5fc-d354c11b6055/ibip-ok-Ymojs.png"
      alt="Industrial Park"
      className="w-full h-full object-cover"
    />
  </div>

  {/* Overlay */}
  <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary/80 via-primary/60 to-foreground/90"></div>

  {/* Content */}
  <div className="relative z-10 container-custom">

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-8"
    >

      <img
        src={logoIBIP}
        alt={companyData.company.shortName}
        className="h-[60px] md:h-[80px] w-auto object-contain drop-shadow-xl"
      />

      <span className="inline-block rounded-full border border-accent/30 bg-accent/20 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-accent-foreground">
        {companyData.hero.badge}
      </span>

      <h1 className="text-5xl font-extrabold tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
        {companyData.hero.title}
      </h1>

      <p className="max-w-3xl text-xl leading-relaxed text-primary-foreground/80 md:text-2xl">
        {companyData.hero.subtitle}
      </p>

      <div className="flex flex-col gap-4 pt-4 sm:flex-row">

        <Button
          size="lg"
          className="rounded-xl bg-accent px-8 py-6 text-lg text-accent-foreground hover:bg-accent/90"
          asChild
        >
          <Link to={companyData.hero.primaryCTA.link}>
            {companyData.hero.primaryCTA.label}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>

        <Button
          size="lg"
          variant="outline"
          className="rounded-xl border-white/20 bg-white/10 px-8 py-6 text-lg text-white hover:bg-white/20"
          asChild
        >
          <Link to={companyData.hero.secondaryCTA.link}>
            {companyData.hero.secondaryCTA.label}
          </Link>
        </Button>

      </div>

    </motion.div>

  </div>

</section>

        {/* Why Choose IBIP - Bento Grid */}
        <section className="section-spacing bg-muted">
          <div className="container-custom">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-foreground mb-4">Why Choose IBIP</h2>
              <p className="text-lg text-muted-foreground">Strategic advantages that position your business for sustainable growth and operational excellence.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-card rounded-3xl p-8 shadow-sm border border-border/50 flex flex-col justify-between">
                <div>
                  <MapPin className="w-10 h-10 text-primary mb-6" />
                  <h3 className="text-2xl font-bold text-foreground mb-3">Strategic Location</h3>
                  <p className="text-muted-foreground">Located on Bintan Island, offering direct access to international shipping lanes and proximity to major Southeast Asian markets, ensuring seamless logistics and supply chain integration.</p>
                </div>
              </div>
              <div className="bg-primary text-primary-foreground rounded-3xl p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <Zap className="w-10 h-10 text-accent mb-6" />
                  <h3 className="text-2xl font-bold mb-3">Renewable Energy</h3>
                  <p className="text-primary-foreground/80">Powered by large-scale solar infrastructure, reducing carbon footprint and operational costs.</p>
                </div>
              </div>
              <div className="bg-card rounded-3xl p-8 shadow-sm border border-border/50">
                <Server className="w-10 h-10 text-secondary mb-6" />
                <h3 className="text-xl font-bold text-foreground mb-3">Digital Infrastructure</h3>
                <p className="text-muted-foreground">Modern, energy-efficient data centers supporting rapid digital transformation.</p>
              </div>
              <div className="md:col-span-2 bg-card rounded-3xl p-8 shadow-sm border border-border/50 flex items-center gap-8">
                <div className="flex-1">
                  <Leaf className="w-10 h-10 text-primary mb-6" />
                  <h3 className="text-2xl font-bold text-foreground mb-3">ESG Principles</h3>
                  <p className="text-muted-foreground">Deeply integrated environmental, social, and governance frameworks ensuring long-term sustainability and compliance with international standards.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

       {/* Industries We Enable */}
<section className="py-12 bg-background border-y border-border/50">
  <div className="container-custom">

    <div className="text-center mb-8">
      <span className="uppercase tracking-[0.25em] text-xs font-semibold text-primary">
        Industries We Enable
      </span>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">

      {[
        {
          icon: Leaf,
          title: "Renewable Energy",
        },
        {
          icon: Cpu,
          title: "Digital Infrastructure",
        },
        {
          icon: Building2,
          title: "Green Manufacturing",
        },
        {
          icon: Globe,
          title: "Maritime Industry",
        },
        {
          icon: Fish,
          title: "Aquaculture",
        },
        {
          icon: Truck,
          title: "Logistics",
        },
      ].map((item) => (
        <div
          key={item.title}
          className="group flex flex-col items-center text-center transition-all duration-300"
        >
          <div className="w-11 h-11 rounded-full border border-border flex items-center justify-center mb-3 transition-all duration-300 group-hover:border-primary group-hover:bg-primary/5">
            <item.icon className="w-5 h-5 text-muted-foreground transition-colors duration-300 group-hover:text-primary" />
          </div>

          <p className="text-sm font-medium text-muted-foreground leading-5 transition-colors duration-300 group-hover:text-foreground">
            {item.title}
          </p>
        </div>
      ))}

    </div>

  </div>
</section>

        {/* CTA Section */}
        <section className="section-spacing bg-primary text-primary-foreground">
          <div className="container-custom text-center max-w-3xl mx-auto">
            <h2 className="text-center">
  Ready to Build the Future of Industry? </h2>
            <p className="mx-auto max-w-3xl text-xl text-primary-foreground/80 text-center mb-8">
  Connect with our team to explore investment opportunities and secure your place in Indonesia's premier sustainable industrial park.
</p>
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl px-8 py-6 text-lg" asChild>
              <Link to="/contact">Contact Us Today</Link>
            </Button>
          </div>
        </section>
      </main>

      <WhatsAppButton />
      <Footer />
    </>;
}
export default HomePage;