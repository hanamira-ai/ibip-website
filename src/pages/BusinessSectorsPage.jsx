import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Zap, Battery, Server, Fish, ChevronDown, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

function BusinessSectorsPage() {
  const [expandedSector, setExpandedSector] = useState('power');

  const sectors = [
    {
  id: 'power',
  icon: Zap,

  title: 'Power Plant',

  shortDesc:
    'Clean energy infrastructure supporting sustainable industrial development.',

  description:
    'IBIP develops clean power generation infrastructure designed to provide reliable and environmentally responsible energy for industrial operations. By integrating renewable energy technologies, the power plant supports long-term sustainability while reducing greenhouse gas emissions.',

  benefits: [
    'Clean and renewable energy supply',
    'Environmentally friendly operations',
    'Reduced greenhouse gas emissions',
    'Reliable industrial power infrastructure'
  ],

  potential:
    'Supporting Indonesia’s transition toward a low-carbon economy while providing long-term energy security for industrial investment.',

  projects: [
    'Renewable Energy Development',
    'Integrated Power Infrastructure'
  ]
},
{
  id: 'battery',
  icon: Battery,

  title: 'Battery Industry',

  shortDesc:
    'Advanced iron-chromium flow battery technology for long-duration energy storage.',

  description:
    'IBIP supports the development of advanced iron-chromium flow battery technology to provide safe, reliable, and cost-efficient energy storage solutions. Designed for long service life and industrial-scale applications, this technology strengthens renewable energy integration and enhances energy resilience.',

  benefits: [
    'Low-cost and economical energy storage',
    'Long service life',
    'High operational safety',
    'Supports renewable energy integration'
  ],

  potential:
    'Strengthening Indonesia’s clean energy ecosystem through scalable and sustainable battery technology for industrial and utility applications.',

  projects: [
    'Iron-Chromium Flow Battery',
    'Energy Storage Development'
  ]
},
    {
  id: 'digital',
  icon: Server,

  title: 'Digital Infrastructure',

  shortDesc:
    'Supporting AI growth and the future digital economy.',

  description:
    'IBIP develops digital infrastructure designed to support artificial intelligence, cloud computing, secure data management, and future digital economic growth. Built with reliability and scalability in mind, this infrastructure strengthens industrial connectivity and digital transformation.',

  benefits: [
    'AI-ready digital infrastructure',
    'Secure and reliable data ecosystem',
    'High-performance connectivity',
    'Supporting digital transformation'
  ],

  potential:
    'Providing the digital foundation required to accelerate innovation, attract technology investment, and strengthen Indonesia’s digital economy.',

  projects: [
    'AI Infrastructure',
    'Digital Connectivity',
    'Data Management'
  ]
},
    {
  id: 'aquaculture',
  icon: Fish,

  title: 'Aquaculture',

  shortDesc:
    'Sustainable fisheries and seed production for future food security.',

  description:
    'IBIP supports sustainable aquaculture through modern seed production systems that improve productivity, ensure product quality, and contribute to a reliable source of fisheries protein. The development emphasizes environmental responsibility and long-term sustainability.',

  benefits: [
    'Efficient seed production',
    'High-quality fisheries protein',
    'Sustainable cultivation practices',
    'Environmentally responsible operations'
  ],

  potential:
    'Supporting sustainable food production while creating long-term value for regional economic development and export opportunities.',

  projects: [
    'Seed Production',
    'Sustainable Aquaculture',
    'Food Security Initiative'
  ]
},
  ];

  return (
    <>
      <Helmet>
        <title>Integrated Solutions - IBIP</title>
        <meta name="description" content="Explore IBIP's integrated solutions that combine clean energy, advanced manufacturing, digital infrastructure, and sustainable development." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[40vh] flex items-center justify-center bg-primary overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1506399558188-acca6f8cbf41')] bg-cover bg-center mix-blend-overlay"></div>
          <div className="container-custom relative z-10 text-center py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-primary-foreground mb-6">Integrated Solutions</h1>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Delivering integrated solutions through clean energy, battery technology,
  aquaculture, and digital infrastructure to support sustainable regional
  development and long-term investment.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Interactive Sectors */}
        <section className="section-spacing bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              
              {/* Sidebar Navigation */}
              <div className="lg:col-span-4 space-y-4">
                {sectors.map((sector) => (
                  <button
                    key={sector.id}
                    onClick={() => setExpandedSector(sector.id)}
                    className={`w-full text-left p-6 rounded-2xl transition-all duration-300 flex items-center justify-between group ${
                      expandedSector === sector.id 
                        ? 'bg-primary text-primary-foreground shadow-lg' 
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    <div className="flex items-start gap-4">

  <div
    className={`mt-1 ${
      expandedSector === sector.id
        ? 'text-accent'
        : 'text-primary'
    }`}
  >
    <sector.icon className="w-6 h-6" />
  </div>

  <div className="flex-1">

    <h3 className="font-semibold text-lg leading-tight">
      {sector.title}
    </h3>

    <p
      className={`mt-2 text-sm leading-6 ${
        expandedSector === sector.id
          ? 'text-primary-foreground/80'
          : 'text-muted-foreground'
      }`}
    >
      {sector.shortDesc}
    </p>

  </div>

</div>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${expandedSector === sector.id ? 'rotate-180 text-primary-foreground' : 'text-muted-foreground -rotate-90'}`} />
                  </button>
                ))}
              </div>

              {/* Content Area */}
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  {sectors.map((sector) => (
                    expandedSector === sector.id && (
                      <motion.div
                        key={sector.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="bg-card rounded-3xl p-8 md:p-12 shadow-sm border border-border/50"
                      >
                        <span className="inline-block uppercase tracking-[0.2em] text-primary text-sm font-semibold mb-4">
  Integrated Solution
</span>
                        <div className="flex items-center gap-4 mb-6">
                          <div className="p-4 bg-primary/10 rounded-2xl text-primary">
                            <sector.icon className="w-8 h-8" />
                          </div>
                          <h2 className="text-3xl">{sector.title}</h2>
                        </div>
                        
                        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                          {sector.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                          <div>
                            <h3 className="text-xl mb-4">Key Benefits</h3>
                            <ul className="space-y-3">
                              {sector.benefits.map((benefit, idx) => (
                                <li key={idx} className="flex items-start gap-3">
                                  <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                                  <span className="text-muted-foreground">{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="bg-muted rounded-2xl p-6">
                            <h3 className="text-lg mb-3">Strategic Value</h3>
                            <p className="text-sm text-muted-foreground mb-6">{sector.potential}</p>
                            <h4 className="text-sm font-bold uppercase tracking-wider mb-3">Key Highlights</h4>
                            <ul className="space-y-2">
                              {sector.projects.map((proj, idx) => (
                               <li
  key={idx}
  className="flex items-center gap-3 text-sm font-medium text-foreground"
>
  <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
  <span>{proj}</span>
</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl" asChild>
                          <Link to="/projects">View Related Projects</Link>
                        </Button>
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default BusinessSectorsPage;