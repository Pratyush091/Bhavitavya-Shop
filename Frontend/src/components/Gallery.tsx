import { useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "./ProductCard";
import { GalleryFilter } from "./GalleryFilter";
import { Button } from "./ui/button";
import { Grid, List } from "lucide-react";

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const allArtworks = [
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
      title: "Divine Feminine Print",
      price: 8500,
      image: "https://images.unsplash.com/photo-1724424982688-ad5f9dffd488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBnb2RkZXNzJTIwYXJ0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzU5ODI4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Print",
      medium: "Giclée Print",
      dimensions: "16\" x 20\"",
      isOriginal: false,
    },
    {
      id: 7,
      title: "Lotus Meditation",
      price: 42000,
      image: "https://images.unsplash.com/photo-1724424983177-5e8f3d62239e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBteXRob2xvZ3klMjBkaXZpbmUlMjBhcnR8ZW58MXx8fHwxNzU5ODI4ODA3fDA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Spiritual",
      medium: "Acrylic on Canvas",
      dimensions: "24\" x 30\"",
      isOriginal: true,
    },
    {
      id: 8,
      title: "Krishna's Flute Print",
      price: 6500,
      image: "https://images.unsplash.com/photo-1738854928521-b69da80f2452?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3JkJTIwc2hpdmElMjBzcGlyaXR1YWwlMjBhcnQlMjBwYWludGluZ3xlbnwxfHx8fDE3NTk4Mjg4MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      category: "Print",
      medium: "Fine Art Print",
      dimensions: "12\" x 16\"",
      isOriginal: false,
    },
  ];

  const categories = Array.from(new Set(allArtworks.map(artwork => artwork.category)));

  const filteredArtworks = selectedCategory === "All" 
    ? allArtworks 
    : allArtworks.filter(artwork => artwork.category === selectedCategory);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-serif text-primary mb-6">
            Art Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our complete collection of contemporary figurative and mythological artworks. 
            Each piece is a window into the divine realm of Indian spirituality.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-between items-center mb-8"
        >
          <div className="flex items-center space-x-2 mb-4 sm:mb-0">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Showing {filteredArtworks.length} of {allArtworks.length} artworks
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <GalleryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </motion.div>

        {/* Gallery Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`grid gap-8 ${
            viewMode === "grid" 
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
              : "grid-cols-1 md:grid-cols-2"
          }`}
        >
          {filteredArtworks.map((artwork, index) => (
            <motion.div
              key={artwork.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard {...artwork} />
            </motion.div>
          ))}
        </motion.div>

        {/* Load More */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-primary px-8 py-6"
          >
            Load More Artworks
          </Button>
        </motion.div>
      </div>
    </section>
  );
}