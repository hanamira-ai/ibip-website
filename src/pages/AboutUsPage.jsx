import React, { useState } from 'react';
import { Link } from "react-router-dom";
import LeadershipModal from "@/leadership/LeadershipModal";
import { Button } from '@/components/ui/button';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeLeft, fadeRight, fadeUp, staggerContainer } from '@/lib/animation';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { leadership } from "@/data/leadershipData";
import wajisPhoto from "@/assets/team/wajis-a-mangkonna-new.png";
import { Target, Eye, Award, Users, Leaf, Zap, ShieldCheck, Globe, Building2, Cpu, CheckCircle2 } from 'lucide-react';

function AboutUsPage() {
  const [selectedLeader, setSelectedLeader] = useState(null);

 const SHOW_HISTORY = false;
const SHOW_LEADERSHIP = true;
const SHOW_CTA = true;
const SHOW_SUPPORTING_LEADERS = false;
const SHOW_ESTIMATED_INVESTMENT = false;
  const values = [
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "Embedding environmental stewardship into every stage of industrial development to create long-term value.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description:
      "Driving industrial transformation through renewable energy, smart infrastructure, and emerging technologies.",
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    description:
      "Operating with transparency, accountability, and responsible governance across all business activities.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Creating lasting partnerships with investors, government, communities, and global industry leaders.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Delivering world-class industrial ecosystems that meet international standards for quality and sustainability.",
  },
];

  const advantages = [
  {
    icon: MapPin,
    title: "Strategic Location",
    description:
      "Located in Bintan with direct access to major regional shipping routes and Southeast Asian markets.",
  },
  {
    icon: Leaf,
    title: "Green Energy Ecosystem",
    description:
      "Designed around large-scale renewable energy generation and battery storage to support low-carbon industries.",
  },
  {
    icon: Cpu,
    title: "Smart Infrastructure",
    description:
      "Future-ready infrastructure integrating digital connectivity, automation, and Industry 4.0 technologies.",
  },
  {
    icon: Building2,
    title: "Integrated Industrial Park",
    description:
      "A comprehensive ecosystem where industries, logistics, utilities, and supporting services operate seamlessly.",
  },
  {
    icon: Globe,
    title: "Global ESG Alignment",
    description:
      "Developed with strong environmental, social, and governance principles to meet international expectations.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Investment Value",
    description:
      "Built to create sustainable economic growth through resilient infrastructure and strategic partnerships.",
  },
];


  const heroStats = [
  {
    value: '22 GW',
    label: 'Solar Capacity',
  },
  {
    value: '72 GWh',
    label: 'Energy Storage',
  },
  {
    value: '10,000 ha',
    label: 'Development Area',
  },

  ...(SHOW_ESTIMATED_INVESTMENT
    ? [{
        value: 'SGD 27B',
        label: 'Estimated Investment',
      }]
    : []),
];
const corporateInfo = [
  {
    title: "Company Name",
    value: "PT International Bintan Industrial Park (IBIP)",
  },
  {
    title: "Business Identification Number (NIB)",
    value: "0101990.AH.01.01 Tahun 2024",
  },
  {
    title: "Tax Identification Number (NPWP)",
    value: "28.832.744.8-022.000",
  },
  {
    title: "Deed of Establishment",
    value: "Deed No. 11, 19 December 2024",
  },
];
const overviewHighlights = [
  {
    title: "Green SEZ",
    description: "Integrated Special Economic Zone",
  },
  {
    title: "Renewable Energy",
    description: "Solar & Energy Storage Ecosystem",
  },
  {
    title: "Strategic Location",
    description: "Gateway to Southeast Asia",
  },
  {
    title: "ESG Commitment",
    description: "Built for Sustainable Growth",
  },
];

  // Helper icons for advantages
  function MapPin(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>; }
  function Sun(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>; }
  function Server(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/></svg>; }

  return (
    <>
      <Helmet>
        <title>About Us - IBIP | Sustainable Industrial Ecosystem</title>
        <meta name="description" content="Learn about IBIP's mission, vision, core values, and the leadership team driving Indonesia's premier sustainable industrial park." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
<section className="relative overflow-hidden bg-primary min-h-[78vh] flex items-center">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center scale-105"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1697869162556-ab57db502c09')",
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-primary/75" />

  {/* Gradient */}
  <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/40" />

  <div className="container-custom relative z-10 py-32">

    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .8 }}
      className="max-w-4xl"
    >

      {/* Badge */}

      <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2 text-xs tracking-[0.25em] uppercase text-white mb-8">

        Green Integrated Special Economic Zone

      </span>

      {/* Heading */}

      <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white mb-8">

        Building Indonesia's

        <br />

        <span className="text-accent">
          Next Green Industrial Ecosystem
        </span>

      </h1>

      {/* Description */}

      <p className="max-w-3xl text-lg md:text-xl leading-8 text-white/80">

        International Bintan Industrial Park (IBIP) is developing an integrated
        Green Special Economic Zone in Bintan that combines renewable energy,
        digital infrastructure, maritime industries, and future manufacturing to
        accelerate Indonesia's sustainable economic transformation.

      </p>

      {/* CTA */}

<div className="mt-10">

  <Button
    asChild
    size="lg"
    className="
      rounded-full
      px-10
      py-6
      text-base
      font-semibold
      bg-accent
      text-primary
      hover:bg-accent/90
      shadow-lg
      hover:shadow-xl
      transition-all
      duration-300
    "
  >
    <Link to="/contact">
      Get in Touch
    </Link>
  </Button>

</div>

    </motion.div>

    {/* Statistics */}

    <motion.div

      initial={{ opacity: 0, y: 30 }}

      animate={{ opacity: 1, y: 0 }}

      transition={{ delay: .35 }}

      className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-24"

    >

      {overviewHighlights.map((item) => (

  <div key={item.title}>

    <div className="text-2xl font-bold text-primary mb-2">
      {item.title}
    </div>

    <div className="text-sm leading-6 text-muted-foreground">
      {item.description}
    </div>

  </div>

))}

    </motion.div>

  </div>

</section>
{/* Company Overview */}

<section className="section-spacing bg-background">

  <div className="container-custom">

    {/* Heading */}

    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto mb-20"
    >

      <span className="inline-block text-primary uppercase tracking-[0.25em] text-sm font-semibold mb-4">

        Company Overview

      </span>

      <h2 className="mb-6">

        Building Southeast Asia's
        <span className="text-primary"> Green Industrial Future</span>

      </h2>

      <p className="text-lg text-muted-foreground">

        International Bintan Industrial Park (IBIP) is developing an
        integrated Green Special Economic Zone that combines renewable
        energy, digital infrastructure, maritime industries, and future
        manufacturing into one sustainable industrial ecosystem.

      </p>

    </motion.div>


    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* LEFT */}

      <motion.div
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >

        <h3 className="text-3xl mb-6">

          A New Generation of
          Industrial Development

        </h3>

        <p className="text-muted-foreground leading-8 mb-6">

          IBIP is designed to become a strategic gateway for green
          industrial investment in Indonesia. Through clean energy,
          sustainable infrastructure, and digital connectivity,
          the park aims to create long-term value for investors,
          businesses, communities, and the environment.

        </p>

        <p className="text-muted-foreground leading-8 mb-10">

          By integrating renewable energy generation, battery storage,
          smart infrastructure, and environmentally responsible planning,
          IBIP is establishing a future-ready industrial ecosystem aligned
          with global ESG expectations.

        </p>

        <a
  href="#mission-vision"
  className="group inline-flex items-center font-semibold text-primary"
>
  Learn More About Our Vision

  <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />

</a>

      </motion.div>

      {/* RIGHT */}

      <motion.div
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >

        <div className="rounded-[32px] border border-border/50 bg-card p-10 shadow-lg">

          <div className="grid grid-cols-2 gap-8">

            {heroStats.map((item) => (

              <div key={item.label}>

                <div className="text-4xl font-bold text-primary mb-2">

                  {item.value}

                </div>

                <div className="uppercase tracking-wider text-xs text-muted-foreground">

                  {item.label}

                </div>

              </div>

            ))}

          </div>

          <div className="mt-10 pt-8 border-t border-border">

            <p className="text-muted-foreground leading-7">

              Positioned in Bintan, Indonesia, IBIP is envisioned as one
              of Southeast Asia's most advanced green industrial ecosystems,
              supporting global decarbonization and sustainable economic growth.

            </p>

          </div>

        </div>

      </motion.div>

    </div>

  </div>

</section>

 {/* Mission & Vision */}
<section
  id="mission-vision"
  className="section-spacing bg-background"
>
  <div className="container-custom">

    {/* Heading */}
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto mb-16"
    >
      <span className="inline-block uppercase tracking-[0.25em] text-primary text-sm font-semibold mb-4">
        Our Purpose
      </span>

      <h2 className="mb-4">
        Mission & Vision
      </h2>

      <p className="text-muted-foreground text-lg">
        Guided by sustainability, innovation, and responsible industrial development.
      </p>
    </motion.div>

    {/* Cards */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

      {/* Mission */}
      <motion.div
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-card rounded-[32px] p-10 border border-border/50 shadow-lg hover:-translate-y-2 transition-all duration-500"
      >
        <Target className="w-14 h-14 text-primary mb-6" />

        <h2 className="mb-4">
          Our Mission
        </h2>

        <p className="text-muted-foreground leading-8 text-lg">
          To develop an integrated Green Special Economic Zone that accelerates
          sustainable industrial growth through renewable energy, smart
          infrastructure, strategic partnerships, and responsible environmental
          stewardship.
        </p>
      </motion.div>

      {/* Vision */}
      <motion.div
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="bg-gradient-to-br from-primary to-primary/90 rounded-[32px] p-10 text-primary-foreground shadow-lg hover:-translate-y-2 transition-all duration-500"
      >
        <Eye className="w-14 h-14 text-accent mb-6" />

        <h2 className="mb-4">
          Our Vision
        </h2>

        <p className="text-primary-foreground/90 leading-8 text-lg">
          To become Southeast Asia's leading Green Industrial Ecosystem,
          setting new benchmarks for clean energy, digital innovation,
          and sustainable economic development.
        </p>
      </motion.div>

    </div>

  </div>
</section>

{/* Core Values */}
<section className="section-spacing bg-background">

  <div className="container-custom">

    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto mb-20"
    >

      <span className="inline-block uppercase tracking-[0.25em] text-primary text-sm font-semibold mb-4">
        Our Values
      </span>

      <h2 className="mb-6">
        Principles That Drive
        <span className="text-primary"> Sustainable Growth</span>
      </h2>

      <p className="text-lg text-muted-foreground">
        Every decision at IBIP is guided by long-term sustainability,
        responsible governance, technological innovation, and strategic
        collaboration.
      </p>

    </motion.div>

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
    >

      {values.map((value) => (

        <motion.div
          key={value.title}
          variants={fadeUp}
          className="group bg-card rounded-[28px] border border-border/50 p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
        >

          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-all">

            <value.icon className="w-8 h-8 text-primary group-hover:text-white"/>

          </div>

          <h3 className="text-xl mb-3">

            {value.title}

          </h3>

          <p className="leading-7 text-muted-foreground">

            {value.description}

          </p>

        </motion.div>

      ))}

    </motion.div>

  </div>

</section>

        {/* History */}
        {SHOW_HISTORY && (
        <section className="section-spacing bg-background">
          <div className="container-custom max-w-4xl">
            <h2 className="text-center mb-16">Our History</h2>
            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {[
                { year: '2023', title: 'Foundation', desc: 'IBIP established with a vision to create Indonesia\'s first fully integrated sustainable industrial park.' },
                { year: '2024', title: 'Solar Hub Launch', desc: 'Commenced construction of large-scale solar power facilities, establishing our renewable energy foundation.' },
                { year: '2025', title: 'Digital & Aquaculture Integration', desc: 'Opened green data centers and sustainable aquaculture facilities, completing the ecosystem.' },
                { year: '2026', title: 'Global Expansion', desc: 'Attracting international investment and scaling operations across all sectors.' }
              ].map((item, idx) => (
                <motion.div key={idx} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-primary text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    <span className="text-xs font-bold">{item.year.slice(-2)}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-card p-6 rounded-2xl shadow-sm border border-border/50">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-primary text-xl">{item.title}</h3>
                      <span className="text-sm font-medium text-accent">{item.year}</span>
                    </div>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        )}
        
{/* Why IBIP */}

<section className="section-spacing bg-muted/30">

  <div className="container-custom">

    <motion.div

      variants={fadeUp}

      initial="hidden"

      whileInView="visible"

      viewport={{ once: true }}

      className="text-center max-w-3xl mx-auto mb-20"

    >

      <span className="inline-block uppercase tracking-[0.25em] text-primary text-sm font-semibold mb-4">

        Why IBIP

      </span>

      <h2>

        A Strategic Destination for
        Sustainable Investment

      </h2>

      <p className="text-lg text-muted-foreground mt-6">

        Combining renewable energy, strategic location,
        integrated infrastructure, and ESG commitment,
        IBIP provides an ecosystem designed for long-term growth.

      </p>

    </motion.div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

      {advantages.map((adv)=>(

        <motion.div

          key={adv.title}

          variants={fadeUp}

          initial="hidden"

          whileInView="visible"

          viewport={{ once:true }}

          className="bg-background rounded-[28px] p-8 border border-border/50 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"

        >

          <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">

            <adv.icon className="w-7 h-7 text-primary"/>

          </div>

          <h3 className="text-xl mb-3">

            {adv.title}

          </h3>

          <p className="leading-7 text-muted-foreground">

            {adv.description}

          </p>

        </motion.div>

      ))}

    </div>

  </div>

</section>

       {/* Leadership */}
{SHOW_LEADERSHIP && (
<section className="section-spacing bg-background">

  <div className="container-custom">

    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto mb-20"
    >

      <span className="inline-block uppercase tracking-[0.25em] text-primary text-sm font-semibold mb-4">
        Leadership
      </span>

      <h2 className="mb-6">
        Leadership Driving
        <span className="text-primary"> Sustainable Transformation</span>
      </h2>

      <p className="text-lg text-muted-foreground">
        IBIP is led by professionals with extensive experience in investment,
        industrial development, sustainable infrastructure, and strategic
        partnerships.
      </p>

    </motion.div>

   <>
  {/* Featured Leader */}
  {leadership
    .filter((leader) => leader.featured)
    .map((leader) => (
      <motion.div
        key={leader.name}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-14 overflow-hidden rounded-[36px] border border-border/50 bg-gradient-to-br from-background to-muted/20 shadow-xl"
      >
        <div className="grid lg:grid-cols-5">

          {/* Photo */}
          <div className="lg:col-span-2">
            <div className="aspect-[4/5] overflow-hidden">
              {leader.image ? (
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-primary/10">
                  <span className="text-6xl font-bold text-primary">
                    {leader.name
                      .split(" ")
                      .map((word) => word[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 p-8 lg:p-12 flex flex-col justify-center">

            <span className="uppercase tracking-[0.25em] text-xs font-semibold text-primary mb-4">
              Executive Leadership
            </span>

            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              {leader.name}
            </h2>

            <p className="mt-3 text-xl text-accent font-medium">
              {leader.title}
            </p>

            <p className="mt-8 leading-8 text-muted-foreground">
              {leader.bio}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {leader.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10">
              <Button asChild className="rounded-full px-7">
  <Link to={`/leadership/${leader.slug}`}>
    View Full Profile
  </Link>
</Button>
            </div>

          </div>

        </div>
      </motion.div>
    ))}

  {/* Supporting Leaders */}
{SHOW_SUPPORTING_LEADERS && (
<div className="grid md:grid-cols-2 gap-8">
    {leadership
      .filter((leader) => !leader.featured)
      .map((leader) => (
        <motion.div
          key={leader.name}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="rounded-[28px] border border-border/50 bg-card p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
        >
          <div className="flex gap-5">

            <div className="h-24 w-20 overflow-hidden rounded-2xl bg-muted shrink-0">
              {leader.image ? (
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-primary/10">
                  <span className="font-bold text-primary">
                    {leader.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1">
              <h3 className="text-xl font-semibold">
                {leader.name}
              </h3>

              <p className="text-primary mt-1">
                {leader.title}
              </p>

              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {leader.bio}
              </p>

              <Link
  to={`/leadership/${leader.slug}`}
  className="mt-5 inline-block font-semibold text-primary transition-colors hover:text-accent"
>
  View Full Profile →
</Link>
            </div>

          </div>
        </motion.div>
      ))}
    </div>
    )}
</>

</div>

</section>
)}
{/* Corporate Information */}

<section className="section-spacing bg-muted/30">

  <div className="container-custom">

    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="text-center max-w-3xl mx-auto mb-20"
    >

      <span className="inline-block uppercase tracking-[0.25em] text-primary text-sm font-semibold mb-4">
        Corporate Information
      </span>

      <h2 className="mb-6">
        Legal & Corporate Identity
      </h2>

      <p className="text-lg text-muted-foreground">
        PT International Bintan Industrial Park (IBIP) is legally established
        and operates in accordance with the applicable regulations of the
        Republic of Indonesia.
      </p>

    </motion.div>

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="grid md:grid-cols-2 gap-8"
    >

      {corporateInfo.map((item) => (

        <motion.div
          key={item.title}
          variants={fadeUp}
          className="rounded-[28px] border border-border/50 bg-card p-8 shadow-sm hover:shadow-lg transition-all duration-300"
        >

          <h3 className="text-lg font-semibold text-primary mb-3">
            {item.title}
          </h3>

          <p className="text-muted-foreground leading-7">
            {item.value}
          </p>

        </motion.div>

      ))}

    </motion.div>

  </div>

</section>
      </main>

      <Footer />
    </>
  );
}

export default AboutUsPage;