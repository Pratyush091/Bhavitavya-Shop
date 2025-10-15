import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { useApp, Artwork } from "../contexts/AppContext";
import { ProductCard } from "../components/ProductCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ArrowRight, Award, Users, Palette } from "lucide-react";

export function HomePage() {
  const { allArtworks, setAllArtworks, setCurrentPage } = useApp();
  const [loading, setLoading] = useState(true);

  // Fetch artworks if not already loaded
  useEffect(() => {
    const fetchArtworks = async () => {
      if (allArtworks.length > 0) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/artworks`);
        const data: Artwork[] = await res.json();
        setAllArtworks(data);
      } catch (err) {
        console.error("Failed to fetch artworks:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchArtworks();
  }, []);

  const featuredArtworks = allArtworks.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1738854928521-b69da80f2452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3JkJTIwc2hpdmElMjBzcGlyaXR1YWwlMjBhcnQlMjBwYWludGluZ3xlbnwxfHx8fDE3NTk4Mjg4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hero Artwork"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
        </div>

        {/* Floating particles animation */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-accent/30 rounded-full"
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 100 - 50, 0],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${80 + Math.random() * 20}%`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif mb-6"
          >
            Bhavitavya Kala
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-xl md:text-2xl mb-8 text-accent"
          >
            Where Divinity Meets Canvas
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => setCurrentPage("shop")}
              className="bg-accent hover:bg-accent/90 text-primary group"
            >
              Explore Artworks
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setCurrentPage("portfolio")}
              className="border-white text-white hover:bg-white hover:text-primary bg-white/10 backdrop-blur-sm cursor-pointer"
            >
              Artist Portfolio
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Featured Artworks Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-6">Featured Artworks</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A curated selection of contemporary spiritual art that captures the essence of divine beauty and human emotion.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-muted-foreground/10 rounded-lg h-80 animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredArtworks.map((artwork) => (
                <ProductCard key={artwork.id} artwork={artwork} />
              ))}
            </div>
          )}

          {!loading && allArtworks.length > 3 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-center mt-12"
            >
              <Button
                size="lg"
                variant="outline"
                onClick={() => setCurrentPage("shop")}
                className="border-accent text-accent hover:bg-accent hover:text-primary"
              >
                View All Artworks
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* About Artist Preview */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758521232999-ddd90aa83765?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBwYWludGluZyUyMHN0dWRpbyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTk3MzMxNjV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Artist in studio"
                className="w-full h-96 object-cover rounded-lg shadow-spiritual"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <h2 className="text-4xl md:text-5xl font-serif">The Artist</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Through the marriage of traditional spiritual themes with contemporary artistic expression, each piece becomes a bridge between the ancient and the modern, the sacred and the accessible.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                With years of dedication to mastering both classical techniques and modern interpretations, the journey continues to explore the depths of human consciousness through divine imagery.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 py-6">
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mx-auto mb-2">
                    <Award className="h-6 w-6 text-accent" />
                  </div>
                  <p className="text-2xl font-serif text-primary">15+</p>
                  <p className="text-sm text-muted-foreground">Awards</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mx-auto mb-2">
                    <Palette className="h-6 w-6 text-accent" />
                  </div>
                  <p className="text-2xl font-serif text-primary">100+</p>
                  <p className="text-sm text-muted-foreground">Artworks</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center w-12 h-12 bg-accent/20 rounded-full mx-auto mb-2">
                    <Users className="h-6 w-6 text-accent" />
                  </div>
                  <p className="text-2xl font-serif text-primary">500+</p>
                  <p className="text-sm text-muted-foreground">Collectors</p>
                </div>
              </div>

              <Button
                size="lg"
                onClick={() => setCurrentPage("portfolio")}
                className="bg-primary hover:bg-primary/90"
              >
                View Portfolio
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
