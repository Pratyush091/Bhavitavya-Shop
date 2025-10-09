import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { Button } from "./ui/button";

export function FeaturedArtworks() {
  const featuredArtworks = [
    {
      id: 1,
      title: "Divine Consciousness",
      price: 85000,
      image: "https://images.unsplash.com/photo-1738854928521-b69da80f2452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3JkJTIwc2hpdmElMjBzcGlyaXR1YWwlMjBhcnQlMjBwYWludGluZ3xlbnwxfHx8fDE3NTk4Mjg4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Deity",
      medium: "Oil on Canvas",
      dimensions: "36\" x 48\"",
      isOriginal: true,
    },
    {
      id: 2,
      title: "Mythological Grace",
      price: 65000,
      image: "https://images.unsplash.com/photo-1724424983177-5e8f3d62239e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBteXRob2xvZ3klMjBkaXZpbmUlMjBhcnR8ZW58MXx8fHwxNzU5ODI4ODA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Mythology",
      medium: "Acrylic on Canvas",
      dimensions: "30\" x 40\"",
      isOriginal: true,
    },
    {
      id: 3,
      title: "Contemporary Soul",
      price: 45000,
      image: "https://images.unsplash.com/photo-1565017890098-6d2c2db73c53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBmaWd1cmF0aXZlJTIwYXJ0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU5ODI4ODA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Portrait",
      medium: "Mixed Media",
      dimensions: "24\" x 32\"",
      isOriginal: true,
    },
    {
      id: 4,
      title: "Spiritual Awakening",
      price: 75000,
      image: "https://images.unsplash.com/photo-1724424982688-ad5f9dffd488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBnb2RkZXNzJTIwYXJ0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzU5ODI4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Deity",
      medium: "Oil on Canvas",
      dimensions: "32\" x 44\"",
      isOriginal: true,
    },
    {
      id: 5,
      title: "Classical Heritage",
      price: 55000,
      image: "https://images.unsplash.com/photo-1621787086846-6b813b6c0888?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBpbmRpYW4lMjBhcnQlMjBzY3VscHR1cmV8ZW58MXx8fHwxNzU5ODI4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Traditional",
      medium: "Watercolor",
      dimensions: "28\" x 36\"",
      isOriginal: true,
    },
    {
      id: 6,
      title: "Divine Feminine",
      price: 70000,
      image: "https://images.unsplash.com/photo-1724424982688-ad5f9dffd488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBnb2RkZXNzJTIwYXJ0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzU5ODI4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Goddess",
      medium: "Oil on Canvas",
      dimensions: "30\" x 42\"",
      isOriginal: true,
    },
  ];

  return (
    <section id="gallery" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-serif text-primary mb-6">
            Featured Artworks
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover our curated collection of contemporary figurative and mythological art, 
            where each piece tells a story of divine inspiration and artistic mastery.
          </p>
        </motion.div>

        {/* Artworks Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {featuredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <ProductCard {...artwork} />
            </motion.div>
          ))}
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-primary px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
          >
            View All Artworks
          </Button>
        </motion.div>
      </div>
    </section>
  );
}