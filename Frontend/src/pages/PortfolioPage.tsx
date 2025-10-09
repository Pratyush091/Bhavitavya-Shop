import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useApp } from '../contexts/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Award, Calendar, MapPin, Users, Palette, Heart, Eye, Star } from 'lucide-react';

export function PortfolioPage() {
  const { setCurrentPage } = useApp();

  const achievements = [
    {
      year: '2024',
      title: 'Contemporary Art Excellence Award',
      organization: 'Indian Art Foundation',
      description: 'Recognized for outstanding contribution to contemporary spiritual art'
    },
    {
      year: '2023',
      title: 'Best Mythological Art Series',
      organization: 'National Gallery of Modern Art',
      description: 'Featured exhibition "Divine Narratives" received critical acclaim'
    },
    {
      year: '2022',
      title: 'Rising Artist of the Year',
      organization: 'Art India Magazine',
      description: 'Honored among the top 30 emerging artists in India'
    }
  ];

  const exhibitions = [
    {
      year: '2024',
      title: 'Sacred Visions',
      venue: 'Mumbai Art Gallery',
      type: 'Solo Exhibition',
      description: 'A comprehensive showcase of spiritual and mythological works'
    },
    {
      year: '2023',
      title: 'Contemporary Devotion',
      venue: 'Delhi Art Fair',
      type: 'Group Exhibition',
      description: 'Featured alongside renowned contemporary spiritual artists'
    },
    {
      year: '2023',
      title: 'Divine Feminine',
      venue: 'Bangalore International Arts Festival',
      type: 'Featured Artist',
      description: 'Special focus on goddess-themed contemporary paintings'
    }
  ];

  const stats = [
    { icon: Palette, number: '120+', label: 'Artworks Created' },
    { icon: Users, number: '500+', label: 'Collectors Worldwide' },
    { icon: Award, number: '15+', label: 'Awards & Recognitions' },
    { icon: Eye, number: '50K+', label: 'Exhibition Visitors' }
  ];

  return (
    <div className="min-h-screen pt-20 pb-16">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <Badge variant="secondary" className="mb-4">Artist Portfolio</Badge>
              <h1 className="text-4xl md:text-6xl font-serif">
                The Journey of <span className="text-gradient-gold">Divine Art</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                A passionate exploration of contemporary figurative and mythological art, 
                where ancient wisdom meets modern artistic expression.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  onClick={() => setCurrentPage('shop')}
                  className="bg-accent hover:bg-accent/90 text-primary"
                >
                  View Artworks
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  onClick={() => setCurrentPage('contact')}
                >
                  Commission Work
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-lg overflow-hidden shadow-spiritual">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758521232999-ddd90aa83765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMHN0dWRpbyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTk3MzMxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Artist in studio"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="text-lg font-medium">In the studio</p>
                  <p className="text-sm text-white/80">Creating divine narratives</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="flex items-center justify-center w-16 h-16 bg-accent/20 rounded-full mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-accent" />
                </div>
                <p className="text-3xl font-serif text-primary mb-2">{stat.number}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Artist Story */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif mb-6">The Artistic Journey</h2>
            <p className="text-xl text-muted-foreground">
              A story of passion, dedication, and the eternal quest to capture divinity on canvas
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="prose prose-lg max-w-none space-y-6 text-muted-foreground leading-relaxed"
          >
            <p>
              The journey began with a deep fascination for the rich tapestry of Indian mythology and spirituality. 
              Growing up surrounded by ancient temples and sacred art, the inspiration to create contemporary 
              interpretations of divine themes was inevitable.
            </p>
            <p>
              After formal training in fine arts with a specialization in figurative painting, the focus shifted 
              towards developing a unique artistic language that could bridge the gap between traditional spiritual 
              iconography and modern artistic sensibilities.
            </p>
            <p>
              Each artwork is a meditation, a spiritual practice that involves deep contemplation of the subject matter. 
              Whether painting the cosmic dance of Shiva or the serene compassion of the Divine Mother, every brushstroke 
              is infused with reverence and devotion.
            </p>
            <p>
              The artistic practice continues to evolve, exploring new mediums and techniques while staying true to the 
              core philosophy of creating art that not only pleases the eye but also touches the soul and elevates 
              the spirit of the viewer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-muted/20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif mb-6">Awards & Recognition</h2>
            <p className="text-xl text-muted-foreground">
              Honored by prestigious institutions and art communities
            </p>
          </motion.div>

          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-spiritual transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full">
                        <Award className="h-6 w-6 text-accent" />
                      </div>
                      <div className="text-2xl font-serif text-accent">{achievement.year}</div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-serif mb-2">{achievement.title}</h3>
                      <p className="text-primary font-medium mb-2">{achievement.organization}</p>
                      <p className="text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Exhibitions */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif mb-6">Exhibitions & Shows</h2>
            <p className="text-xl text-muted-foreground">
              Featured in prestigious galleries and art festivals across India
            </p>
          </motion.div>

          <div className="space-y-6">
            {exhibitions.map((exhibition, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-6 hover:shadow-spiritual transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/20 rounded-full">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div className="text-2xl font-serif text-primary">{exhibition.year}</div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-serif">{exhibition.title}</h3>
                        <Badge variant="outline">{exhibition.type}</Badge>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <p className="text-primary font-medium">{exhibition.venue}</p>
                      </div>
                      <p className="text-muted-foreground">{exhibition.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-spiritual text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-serif mb-6">Commission a Custom Artwork</h2>
            <p className="text-xl mb-8 text-white/90">
              Bring your spiritual vision to life with a personalized artwork created just for you
            </p>
            <Button 
              size="lg"
              onClick={() => setCurrentPage('contact')}
              className="bg-accent hover:bg-accent/90 text-primary"
            >
              Start Your Commission
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}