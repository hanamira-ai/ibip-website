import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Leaf, Droplet, Wind, Users, ShieldCheck, Award, TrendingUp, Activity } from 'lucide-react';

function SustainabilityPage() {
  const metrics = [
    { title: 'Renewable Energy', value: '150 MW', desc: 'Generated daily', icon: Wind },
    { title: 'Carbon Reduced', value: '180k Tons', desc: 'Annual reduction', icon: Leaf },
    { title: 'Waste Reduction', value: '95%', desc: 'Recycling rate', icon: Activity },
    { title: 'Water Conservation', value: '100%', desc: 'Zero discharge', icon: Droplet },
    { title: 'Safety Record', value: '0', desc: 'Lost time incidents', icon: ShieldCheck }
  ];

  const esgSections = [
    {
      title: 'Environmental Initiatives',
      icon: Leaf,
      color: 'text-secondary',
      bg: 'bg-secondary/10',
      items: [
        '100% renewable energy powered operations',
        'Zero-discharge water management systems',
        'Comprehensive waste reduction and recycling',
        'Marine and terrestrial habitat protection'
      ]
    },
    {
      title: 'Social Initiatives',
      icon: Users,
      color: 'text-accent',
      bg: 'bg-accent/10',
      items: [
        'Safe working conditions with zero-harm targets',
        'Local hiring and skills development programs',
        'Fair wages and comprehensive employee benefits',
        'Community investment and stakeholder engagement'
      ]
    },
    {
      title: 'Governance Initiatives',
      icon: ShieldCheck,
      color: 'text-primary',
      bg: 'bg-primary/10',
      items: [
        'Independent board oversight and audit committees',
        'Transparent financial and sustainability reporting',
        'Anti-corruption policies and compliance programs',
        'Robust stakeholder grievance mechanisms'
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Sustainability - IBIP | ESG & Environmental Impact</title>
        <meta name="description" content="Discover IBIP's comprehensive ESG framework, sustainability metrics, and commitment to green industrial development." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[40vh] flex items-center justify-center bg-primary overflow-hidden">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1686007407243-c983562a3c6c')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="container-custom relative z-10 text-center py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-primary-foreground mb-6">Sustainability & ESG</h1>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Measurable environmental performance and responsible governance across all operations.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Metrics Dashboard */}
        <section className="section-spacing bg-muted">
          <div className="container-custom">
            <div className="text-center mb-12">
              <h2 className="mb-4">Impact Dashboard</h2>
              <p className="text-muted-foreground">Real-time metrics tracking our commitment to sustainable development.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {metrics.map((metric, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 text-center flex flex-col items-center justify-center">
                  <div className="p-3 bg-primary/5 rounded-full mb-4">
                    <metric.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-3xl font-bold text-foreground mb-1">{metric.value}</h3>
                  <p className="text-sm font-semibold text-foreground mb-1">{metric.title}</p>
                  <p className="text-xs text-muted-foreground">{metric.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ESG Sections */}
        <section className="section-spacing bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {esgSections.map((section, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-card rounded-3xl p-8 shadow-sm border border-border/50">
                  <div className={`w-14 h-14 rounded-2xl ${section.bg} flex items-center justify-center mb-6`}>
                    <section.icon className={`w-7 h-7 ${section.color}`} />
                  </div>
                  <h3 className="text-2xl mb-6">{section.title}</h3>
                  <ul className="space-y-4">
                    {section.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className={`mt-1.5 w-2 h-2 rounded-full ${section.color.replace('text-', 'bg-')} shrink-0`}></div>
                        <span className="text-muted-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications & Awards */}
        <section className="section-spacing bg-muted">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <h2 className="mb-8 flex items-center gap-3"><ShieldCheck className="text-primary w-8 h-8" /> Certifications</h2>
                <div className="space-y-4">
                  {['ISO 9001:2015 - Quality Management', 'ISO 14001:2015 - Environmental Management', 'ISO 45001:2018 - Occupational Health & Safety'].map((cert, i) => (
                    <div key={i} className="bg-background p-6 rounded-2xl shadow-sm flex items-center gap-4">
                      <Award className="w-6 h-6 text-accent shrink-0" />
                      <span className="font-semibold text-foreground">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h2 className="mb-8 flex items-center gap-3"><TrendingUp className="text-primary w-8 h-8" /> Awards & Recognition</h2>
                <div className="space-y-4">
                  {[
                    { title: 'Green Industrial Development Recognition', year: '2025' },
                    { title: 'Sustainable Infrastructure Excellence Award', year: '2025' },
                    { title: 'Emerging Industrial Innovation Award', year: '2026' }
                  ].map((award, i) => (
                    <div key={i} className="bg-background p-6 rounded-2xl shadow-sm flex items-center justify-between gap-4">
                      <span className="font-semibold text-foreground">{award.title}</span>
                      <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full">{award.year}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default SustainabilityPage;