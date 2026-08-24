import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { TrendingUp, HeartHandshake as Handshake, FileText, Users, ArrowRight, CheckCircle2, MessageSquare as MessageSquareQuote } from 'lucide-react';
import { Button } from '@/components/ui/button';

function InvestorsPartnersPage() {
  const highlights = [
    { icon: TrendingUp, title: 'Strong Growth Trajectory', desc: 'Indonesia\'s economy growing at 5.1% annually with increasing demand for sustainable infrastructure.' },
    { icon: Handshake, title: 'Strategic Partnerships', desc: 'Collaboration with leading global companies in renewable energy and digital infrastructure.' },
    { icon: FileText, title: 'Transparent Reporting', desc: 'Comprehensive financial and ESG reporting aligned with international standards.' },
    { icon: Users, title: 'Experienced Management', desc: 'Leadership team with proven track record in sustainable industrial development.' },
    { icon: CheckCircle2, title: 'Government Support', desc: 'Backed by favorable investment policies and national green energy initiatives.' }
  ];

  const testimonials = [
    { quote: "IBIP's commitment to renewable energy aligns perfectly with our corporate sustainability goals. The infrastructure is world-class.", author: "Global Energy Solutions Ltd." },
    { quote: "The integrated ecosystem at Bintan provides unparalleled operational efficiency. A true model for future industrial parks.", author: "Asia Green Technology Group" },
    { quote: "Transparent governance and strong ESG principles make IBIP an ideal long-term investment partner in Southeast Asia.", author: "Pacific Sustainable Ventures" }
  ];

  const process = [
    { step: '01', title: 'Initial Consultation', desc: 'Discuss investment criteria and partnership objectives with our team.' },
    { step: '02', title: 'Due Diligence Review', desc: 'Access detailed project information, financial models, and site visits.' },
    { step: '03', title: 'Partnership Agreement', desc: 'Structure investment terms and governance frameworks.' },
    { step: '04', title: 'Implementation & Support', desc: 'Close transaction and begin project deployment with full operational support.' }
  ];

  return (
    <>
      <Helmet>
        <title>Investors & Partners - IBIP | Investment Opportunities</title>
        <meta name="description" content="Partner with IBIP for sustainable industrial investments. Explore opportunities in renewable energy and digital infrastructure." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[40vh] flex items-center justify-center bg-primary overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1697869162556-ab57db502c09')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="container-custom relative z-10 text-center py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-primary-foreground mb-6">Investors & Partners</h1>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Join leading global investors in building Indonesia's sustainable industrial future.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Highlights */}
        <section className="section-spacing bg-background">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="mb-4">Key Investment Highlights</h2>
              <p className="text-muted-foreground text-lg">Unique combination of financial returns and environmental impact.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {highlights.map((hl, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-muted rounded-2xl p-8">
                  <hl.icon className="w-10 h-10 text-primary mb-4" />
                  <h3 className="text-xl mb-2">{hl.title}</h3>
                  <p className="text-muted-foreground">{hl.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="section-spacing bg-muted">
          <div className="container-custom">
            <h2 className="text-center mb-16">Investment Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {process.map((p, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="relative">
                  <div className="text-6xl font-extrabold text-primary/10 mb-4">{p.step}</div>
                  <h3 className="text-xl font-bold mb-3">{p.title}</h3>
                  <p className="text-muted-foreground">{p.desc}</p>
                  {idx < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 -right-4 w-8 border-t-2 border-dashed border-border"></div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-spacing bg-background">
          <div className="container-custom">
            <h2 className="text-center mb-16">Client Testimonials</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-card rounded-3xl p-8 shadow-sm border border-border/50 flex flex-col justify-between">
                  <div>
                    <MessageSquareQuote className="w-10 h-10 text-accent mb-6 opacity-50" />
                    <p className="text-lg text-foreground leading-relaxed mb-8 italic">"{t.quote}"</p>
                  </div>
                  <p className="font-bold text-primary">{t.author}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-spacing bg-primary text-primary-foreground">
          <div className="container-custom text-center max-w-4xl mx-auto">
            <h2 className="mb-8">Ready to Explore Opportunities?</h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl" asChild>
                <Link to="/contact">Explore Investment Opportunities</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl bg-white/10 text-white border-white/20 hover:bg-white/20" asChild>
                <Link to="/contact">Request Business Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl bg-white/10 text-white border-white/20 hover:bg-white/20">
                Download Prospectus
              </Button>
              <Button size="lg" variant="ghost" className="rounded-xl text-white hover:bg-white/10 hover:text-white" asChild>
                <Link to="/contact">Contact Investment Team</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default InvestorsPartnersPage;