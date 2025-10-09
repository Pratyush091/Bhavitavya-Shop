import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card } from '../components/ui/card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Mail, Phone, MapPin, Instagram, Youtube, Clock, Send } from 'lucide-react';

export function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted');
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@bhavitavyakala.com',
      href: 'mailto:hello@bhavitavyakala.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 98765 43210',
      href: 'tel:+919876543210'
    },
    {
      icon: MapPin,
      label: 'Studio',
      value: 'Mumbai, Maharashtra, India',
      href: '#'
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@bhavitavyakala',
      href: 'https://instagram.com/bhavitavyakala'
    },
    {
      icon: Youtube,
      label: 'YouTube',
      value: 'Bhavitavya Kala',
      href: 'https://youtube.com/@bhavitavyakala'
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-spiritual text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-serif mb-6">Get in Touch</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto">
              Whether you're interested in commissioning a custom piece, purchasing existing artwork, 
              or simply want to connect, I'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="p-8 shadow-spiritual">
              <h2 className="text-3xl font-serif mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <Input 
                      placeholder="Your first name"
                      className="bg-input-background border-border/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <Input 
                      placeholder="Your last name"
                      className="bg-input-background border-border/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input 
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-input-background border-border/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <Input 
                    placeholder="What would you like to discuss?"
                    className="bg-input-background border-border/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell me about your project, commission ideas, or any questions you have..."
                    rows={6}
                    className="bg-input-background border-border/50"
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg"
                  className="w-full bg-accent hover:bg-accent/90 text-primary"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <Card className="p-8">
              <h3 className="text-2xl font-serif mb-6">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full">
                      <item.icon className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{item.label}</p>
                      <a 
                        href={item.href}
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Social Media */}
            <Card className="p-8">
              <h3 className="text-2xl font-serif mb-6">Follow My Journey</h3>
              <div className="space-y-6">
                {socialLinks.map((social, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-12 h-12 bg-primary/20 rounded-full">
                      <social.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{social.label}</p>
                      <a 
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {social.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Studio Hours */}
            <Card className="p-8">
              <h3 className="text-2xl font-serif mb-6">Studio Hours</h3>
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 bg-secondary/20 rounded-full">
                  <Clock className="h-6 w-6 text-secondary" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Monday - Friday</span>
                    <span>10:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sunday</span>
                    <span>Closed</span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2">
                    Studio visits by appointment only
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Commission Information */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <Card className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-serif mb-4">Commission Process</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary text-sm font-semibold">1</div>
                    <div>
                      <h4 className="font-medium">Consultation</h4>
                      <p className="text-sm text-muted-foreground">Discuss your vision, size, medium, and timeline</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary text-sm font-semibold">2</div>
                    <div>
                      <h4 className="font-medium">Concept & Approval</h4>
                      <p className="text-sm text-muted-foreground">Receive sketches and approve the final concept</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary text-sm font-semibold">3</div>
                    <div>
                      <h4 className="font-medium">Creation</h4>
                      <p className="text-sm text-muted-foreground">Watch your artwork come to life with progress updates</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-primary text-sm font-semibold">4</div>
                    <div>
                      <h4 className="font-medium">Delivery</h4>
                      <p className="text-sm text-muted-foreground">Carefully packaged and delivered to your doorstep</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758521232999-ddd90aa83765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMHN0dWRpbyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTk3MzMxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Commission process"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
          </Card>
        </motion.section>
      </div>
    </div>
  );
}