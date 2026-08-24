import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Briefcase, Users, TrendingUp, Heart, GraduationCap, Globe, MapPin, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

function CareersPage() {
  const reasons = [
    { icon: Globe, title: 'Impactful Work', desc: 'Directly contribute to sustainable industrial development.' },
    { icon: TrendingUp, title: 'Career Growth', desc: 'Clear progression paths in a rapidly expanding company.' },
    { icon: Users, title: 'Great Culture', desc: 'Collaborative, inclusive, and innovative work environment.' },
    { icon: GraduationCap, title: 'Continuous Learning', desc: 'Ongoing training and professional development programs.' },
    { icon: Heart, title: 'Comprehensive Benefits', desc: 'Competitive compensation and health packages.' }
  ];

  const jobs = [
    { title: 'Senior Solar Engineer', dept: 'Renewable Energy', loc: 'Bintan Island', type: 'Full-time', desc: 'Lead the technical operations and optimization of our 150 MW solar power generation facilities.' },
    { title: 'Digital Infrastructure Specialist', dept: 'Technology', loc: 'Bintan Island', type: 'Full-time', desc: 'Manage and optimize our green data center operations and network connectivity.' },
    { title: 'Sustainability Manager', dept: 'ESG', loc: 'Bintan Island', type: 'Full-time', desc: 'Oversee environmental compliance, ESG reporting, and biodiversity protection initiatives.' },
    { title: 'Business Development Executive', dept: 'Commercial', loc: 'Jakarta / Bintan', type: 'Full-time', desc: 'Drive strategic partnerships and attract international investment to the industrial park.' },
    { title: 'Project Manager', dept: 'Operations', loc: 'Bintan Island', type: 'Full-time', desc: 'Coordinate cross-functional teams for the expansion of our integrated aquaculture facilities.' }
  ];

  return (
    <>
      <Helmet>
        <title>Careers - IBIP | Join Our Team</title>
        <meta name="description" content="Explore career opportunities at IBIP. Join us in building Indonesia's sustainable industrial future." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[40vh] flex items-center justify-center bg-primary overflow-hidden">
          <div className="container-custom relative z-10 text-center py-20">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-primary-foreground mb-6">Careers at IBIP</h1>
              <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto">
                Build your career while building a sustainable future.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Work Here */}
        <section className="section-spacing bg-background">
          <div className="container-custom">
            <div className="text-center mb-16">
              <h2 className="mb-4">Why Work at IBIP</h2>
              <p className="text-muted-foreground text-lg">Join a team dedicated to innovation and environmental responsibility.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {reasons.map((reason, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-muted rounded-2xl p-6 text-center">
                  <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg mb-2">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">{reason.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="section-spacing bg-muted">
          <div className="container-custom max-w-5xl">
            <div className="flex items-center justify-between mb-12">
              <h2 className="text-3xl">Open Positions</h2>
              <Button variant="outline" className="rounded-xl hidden sm:flex">View All Positions</Button>
            </div>
            <div className="space-y-4">
              {jobs.map((job, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="bg-card rounded-2xl p-6 md:p-8 shadow-sm border border-border/50 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-primary/30 transition-colors">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {job.dept}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.loc}</span>
                      <span className="px-2 py-0.5 bg-secondary/10 text-secondary rounded font-medium">{job.type}</span>
                    </div>
                    <p className="text-muted-foreground text-sm">{job.desc}</p>
                  </div>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shrink-0" asChild>
                    <Link to="/contact">Apply Now <ArrowRight className="w-4 h-4 ml-2" /></Link>
                  </Button>
                </motion.div>
              ))}
            </div>
            <div className="mt-8 text-center sm:hidden">
              <Button variant="outline" className="rounded-xl w-full">View All Positions</Button>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="section-spacing bg-background">
          <div className="container-custom">
            <h2 className="text-center mb-16">Application Process</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-6 left-[10%] right-[10%] h-0.5 bg-border"></div>
              {[
                { step: '1', title: 'Apply', desc: 'Submit your resume and cover letter.' },
                { step: '2', title: 'Review', desc: 'Our team reviews your qualifications.' },
                { step: '3', title: 'Interview', desc: 'Meet with hiring managers and team.' },
                { step: '4', title: 'Offer', desc: 'Receive offer and begin onboarding.' }
              ].map((p, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} className="relative text-center">
                  <div className="w-12 h-12 mx-auto bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mb-6 relative z-10 shadow-md">
                    {p.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default CareersPage;