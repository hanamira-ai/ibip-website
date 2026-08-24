import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInquiryTypeChange = (value) => {
    setFormData(prev => ({ ...prev, inquiryType: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.inquiryType || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      localStorage.setItem('ibip_contact_submission', JSON.stringify(formData));
      toast.success('Message sent successfully. Our team will contact you soon.');
      setFormData({ name: '', email: '', phone: '', inquiryType: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact Us – PT International Bintan Industrial Park (IBIP)</title>
        <meta name="description" content="Contact IBIP for investment opportunities, partnership inquiries, or general information about the Green Integrated Special Economic Zone in Bintan Island." />
      </Helmet>

      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[30vh] flex items-center justify-center bg-primary overflow-hidden">
          <div className="container-custom relative z-10 text-center py-16">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h1 className="text-primary-foreground mb-4">Contact Us</h1>
              <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                We're here to answer your questions and discuss partnership opportunities.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="section-spacing bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-5 space-y-8"
              >
                <div>
                  <h2 className="text-3xl mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground mb-8">
                    Reach out to our team for inquiries regarding investments, partnerships,
                    or general information about IBIP and the Surya Nusantara Mandala project.
                  </p>
                </div>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Office Address</h3>
                      <p className="text-muted-foreground">
                        Sinarmas Land Plaza, Tower 1, 5th Floor (509)<br />
                        Jl. MH. Thamrin No. 51<br />
                        Central Jakarta 10350, Indonesia
                      </p>
                      <a
                        href="https://maps.app.goo.gl/KSF4sgyVGUSGwDYo9"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline mt-1 inline-block"
                      >
                        View on Google Maps →
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Phone</h3>
                      <a href="tel:+622130124200" className="text-muted-foreground hover:text-primary transition-colors">
                        +6221-30-12-42-00
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Email</h3>
                      <a href="mailto:info@ibip-indonesia.com" className="text-muted-foreground hover:text-primary transition-colors block">
                        info@ibip-indonesia.com
                      </a>
                      <a href="mailto:wadjis@ibip-indonesia.com" className="text-muted-foreground hover:text-primary transition-colors block">
                        wadjis@ibip-indonesia.com
                      </a>
                    </div>
                  </div>

                  {/* Operating Hours */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Operating Hours</h3>
                      <p className="text-muted-foreground">Monday – Friday</p>
                      <p className="text-muted-foreground">09:00 AM – 04:00 PM (WIB / Jakarta Time)</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Button */}
                <div className="pt-2">
                  <Button
                    asChild
                    className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-xl py-6 text-lg"
                  >
                    <a
                      href="https://wa.me/6285210063411"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7"
              >
                <div className="bg-card rounded-3xl p-8 md:p-10 shadow-sm border border-border/50">
                  <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="bg-background"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="bg-background"
                          placeholder="+62..."
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="bg-background"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="inquiryType">Inquiry Type *</Label>
                      <Select value={formData.inquiryType} onValueChange={handleInquiryTypeChange} required>
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select inquiry type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="investment">Investment Inquiry</SelectItem>
                          <SelectItem value="partnership">Partnership Inquiry</SelectItem>
                          <SelectItem value="career">Career Inquiry</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        required
                        className="bg-background resize-none"
                        placeholder="Tell us how we can help you..."
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl py-6"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Sending...' : <><Send className="w-4 h-4 mr-2" /> Send Message</>}
                    </Button>
                  </form>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section className="h-[420px] relative">
          <iframe
            title="IBIP Office Location – Sinarmas Land Plaza, Jakarta"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.421!2d106.8230!3d-6.1944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTEnMzguMCJTIDEwNsKwNDknMjIuOCJF!5e0!3m2!1sen!2sid!4v1000000000000!5m2!1sen!2sid&q=Sinarmas+Land+Plaza,+Jl.+MH.+Thamrin+No.51,+Jakarta"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 w-full h-full"
          />
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ContactPage;