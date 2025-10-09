import { motion } from "framer-motion";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Award, Palette, Heart } from "lucide-react";

export function AboutArtist() {
  const achievements = [
    {
      icon: Award,
      title: "15+ Years",
      description: "Artistic Excellence",
    },
    {
      icon: Palette,
      title: "200+",
      description: "Artworks Created",
    },
    {
      icon: Heart,
      title: "500+",
      description: "Happy Collectors",
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Artist Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-spiritual">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758521232999-ddd90aa83765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMHN0dWRpbyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTk3MzMxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Artist in studio"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating Quote */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-white p-6 rounded-lg shadow-lg max-w-xs"
            >
              <p className="text-sm italic text-muted-foreground">
                "Art is the bridge between the divine and the earthly, 
                where souls meet canvas."
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl sm:text-5xl font-serif text-primary mb-6">
                About the Artist
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Welcome to the spiritual journey of Bhavitavya Kala, where contemporary artistry 
                  meets ancient wisdom. As a contemporary figurative and mythological artist, 
                  I explore the profound connections between the divine realm and human experience.
                </p>
                <p>
                  Each painting is a meditation, a conversation with the sacred, born from years 
                  of studying Indian mythology, philosophy, and the timeless stories that have 
                  shaped our cultural consciousness. My work bridges the gap between traditional 
                  iconography and modern artistic expression.
                </p>
                <p>
                  Through oil, acrylic, and mixed media, I create pieces that not only adorn 
                  walls but touch souls, inviting viewers into a realm where divinity and 
                  humanity dance together on canvas.
                </p>
              </div>
            </div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-6"
            >
              {achievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <achievement.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h4 className="font-semibold text-primary mb-1">
                    {achievement.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6"
              >
                View Portfolio
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-accent text-accent hover:bg-accent hover:text-primary px-8 py-6"
              >
                Commission Artwork
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}