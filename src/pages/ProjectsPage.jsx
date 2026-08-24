import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import heroImage from "@/assets/projects/surya-nusantara-mandala-hero.webp";
import overviewImage from "@/assets/projects/surya-nusantara-overview.webp";
import { MapPin, Calendar, Leaf, Target } from 'lucide-react';


function ProjectsPage() {

  const flagshipProject = {
  title: "Surya Nusantara Mandala Project",
  year: "2026",
  status: "Planning & Early Development",
  location: "Bintan Island",
  scope: "Clean Energy",
  image: heroImage,

  description:
  "Surya Nusantara Mandala Project is the first flagship clean energy development of PT International Bintan Industrial Park (IBIP), initiated in 2026. Designed as a Green Integrated Special Economic Zone (GI-SEZ), the project combines renewable energy, sustainable aquaculture, digital infrastructure, and future energy industries into a single integrated ecosystem. Its mission is to provide sustainable off-grid electricity, clean water, and efficient food production solutions while creating long-term environmental, economic, and social value for communities in Bintan Island.",
developmentType:
  "Green Integrated Special Economic Zone (GI-SEZ)",

status:
  "Planning & Early Development",

  objectives: [
     "Provide sustainable off-grid electricity for communities.",
  "Support agriculture and aquaculture through integrated infrastructure.",
  "Develop renewable-powered digital infrastructure.",
  "Strengthen Indonesia's future battery and energy storage ecosystem.",
  "Support ASTA CITA through food security, renewable energy transition, and rural economic empowerment."
  ] 
};
<div className="mt-8 rounded-2xl bg-primary/5 border border-primary/10 p-6">
  <h4 className="text-lg font-semibold text-foreground mb-3">
    Long-Term Vision
  </h4>

  <p className="text-muted-foreground leading-relaxed">
    The project aims to establish a sustainable industrial ecosystem where
    renewable energy, food production, digital infrastructure, and future
    energy industries work together to support Indonesia's green economic
    transformation.
  </p>
</div>

  return (
    <>
      <Helmet>
        <title>Projects - IBIP | Sustainable Developments</title>
        <meta name="description" content="Explore IBIP's major projects including the Solar Energy Hub, Green Digital Infrastructure, and Integrated Aquaculture Development." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
<section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-primary">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage: `url(${heroImage})`,
    }}
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Content */}
  <div className="container-custom relative z-10 py-24 text-center">

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="max-w-4xl mx-auto"
    >

      {/* Badge */}
      <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-5 py-2 mb-6">
        <span className="text-xs font-semibold tracking-[0.2em] uppercase text-white/90">
          Flagship Project
        </span>
      </div>

      <h1 className="text-primary-foreground mb-6">
        Surya Nusantara
        <br />
        Mandala Project
      </h1>

      <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
        Indonesia's first <strong>Green Integrated Special Economic Zone (GI-SEZ)</strong>,
        bringing together renewable energy, sustainable food production,
        digital infrastructure, and future-ready industrial ecosystems from
        Bintan Island.
      </p>

      <div className="mt-10 flex flex-wrap justify-center gap-4 md:gap-8 text-sm text-white/90">

        <div className="rounded-full bg-white/10 backdrop-blur px-5 py-2 flex items-center gap-2">
    <MapPin className="w-4 h-4" />
    <span>Bintan Island</span>
</div>

        <div className="rounded-full bg-white/10 backdrop-blur px-5 py-2">
          📅 Established 2026
        </div>

        <div className="rounded-full bg-white/10 backdrop-blur px-5 py-2">
          ☀ Clean Energy Development
        </div>

      </div>

    </motion.div>

  </div>

</section>


       {/* Project Overview */}
<section className="section-spacing bg-background">
  <div className="container-custom">

    {/* Section Heading */}
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="max-w-3xl mx-auto text-center mb-16"
    >

      <span className="inline-block text-sm font-semibold tracking-[0.2em] uppercase text-primary mb-4">
        Project Overview
      </span>

      <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-6">
  Building an Integrated Green Economic Future
</h2>

      <p className="text-lg text-muted-foreground leading-relaxed">
        Surya Nusantara Mandala Project represents PT International Bintan
        Industrial Park's long-term commitment to developing a Green
        Integrated Special Economic Zone (GI-SEZ) that balances industrial
        growth, environmental responsibility, and sustainable community
        development.
      </p>

    </motion.div>

    {/* Main Card */}

    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="bg-card rounded-3xl overflow-hidden border border-border shadow-sm flex flex-col lg:flex-row"
    >

      {/* Image */}

      <div className="lg:w-2/5 relative min-h-[420px]">

        <img
  src={overviewImage}
  alt={flagshipProject.title}
  className="absolute inset-0 w-full h-full object-cover"
/>

      </div>

      {/* Content */}

      <div className="lg:w-3/5 p-8 md:p-10">

        <div className="flex flex-wrap gap-3 mb-6">
  <span className="inline-flex rounded-full bg-primary/10 text-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider">
    Flagship Development
  </span>

  <div className="flex items-center gap-2">
  <Leaf className="w-4 h-4 text-primary" />
  Green Integrated Special Economic Zone (GI-SEZ)
</div>
</div>

        <h2 className="text-3xl lg:text-4xl font-bold leading-tight mb-6">
          {flagshipProject.title}
        </h2>

        <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8 text-sm text-muted-foreground">

  <div className="flex items-center gap-2">
    <Calendar className="w-4 h-4 text-primary" />
    {flagshipProject.year}
  </div>

  <div className="flex items-center gap-2">
    <MapPin className="w-4 h-4 text-primary" />
    {flagshipProject.location}
  </div>

  <div className="flex items-center gap-2">
    <Leaf className="w-4 h-4 text-primary" />
    {flagshipProject.scope}
  </div>

  <div className="flex items-center gap-2">
    <Target className="w-4 h-4 text-primary" />
    {flagshipProject.status}
  </div>

</div>

        <p className="text-muted-foreground leading-relaxed mb-8">
  {flagshipProject.description}
</p>

<hr className="border-border mb-8" />

        <div>

          <h3 className="text-xl font-semibold mb-5 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Project Objectives
          </h3>

          <ul className="space-y-4">

            {flagshipProject.objectives.map((item, index) => (

              <li
                key={index}
                className="flex items-start gap-3 text-muted-foreground"
              >

                <div className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />

                <span>{item}</span>

              </li>

            ))}

          </ul>

        </div>

      </div>

    </motion.div>

  </div>
</section>
      </main>

      <Footer />
    </>
  );
}

export default ProjectsPage;