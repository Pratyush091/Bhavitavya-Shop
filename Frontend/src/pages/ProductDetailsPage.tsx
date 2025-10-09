import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Label } from '../components/ui/label';
import { useApp } from '../contexts/AppContext';
import { ProductCard } from '../components/ProductCard';
import { artworks } from '../data/artworks';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, Heart, Share2, ShoppingBag, Ruler, Palette, Calendar, Award, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

export function ProductDetailsPage() {
  const { selectedArtwork, setCurrentPage, addToCart, addToWishlist, isInWishlist } = useApp();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Mock multiple images for each artwork
  const getArtworkImages = (artwork: Artwork) => {
    const images = [artwork.image];
    
    // Add mock additional images based on artwork ID
    switch (artwork.id) {
      case '1': // Cosmic Shiva
        images.push(
          'https://images.unsplash.com/photo-1697262015441-5d15b33d3142?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb3JkJTIwc2hpdmElMjBzcGlyaXR1YWwlMjBhcnQlMjBkZXRhaWxlZCUyMGNsb3NlJTIwdXB8ZW58MXx8fHwxNzU5OTI1NzA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1621787086846-6b813b6c0888?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljYWwlMjBpbmRpYW4lMjBhcnQlMjBzY3VscHR1cmV8ZW58MXx8fHwxNzU5ODI4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080'
        );
        break;
      case '2': // Divine Feminine
        images.push(
          'https://images.unsplash.com/photo-1720036237457-84ba58153a28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBnb2RkZXNzJTIwcGFpbnRpbmclMjBjbG9zZSUyMHVwJTIwZGV0YWlsc3xlbnwxfHx8fDE3NTk5MjU3MDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
          'https://images.unsplash.com/photo-1724424982688-ad5f9dffd488?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGlyaXR1YWwlMjBnb2RkZXNzJTIwYXJ0JTIwcGFpbnRpbmd8ZW58MXx8fHwxNzU5ODI4ODA4fDA&ixlib=rb-4.1.0&q=80&w=1080'
        );
        break;
      case '3': // Contemporary Portrait
        images.push(
          'https://images.unsplash.com/photo-1748200100142-e8d4f689acd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBwb3J0cmFpdCUyMGFydCUyMHBhaW50aW5nJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTk5MjU3MTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
        );
        break;
      default:
        // Add a generic detail image for other artworks
        images.push(artwork.image);
    }
    
    return images;
  };

  const currentImages = selectedArtwork ? getArtworkImages(selectedArtwork) : [];


  if (!selectedArtwork) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif mb-4">Artwork not found</h2>
          <Button onClick={() => setCurrentPage('shop')}>
            Return to Gallery
          </Button>
        </div>
      </div>
    );
  }

  const relatedArtworks = artworks
    .filter(art => art.id !== selectedArtwork.id && art.category === selectedArtwork.category)
    .slice(0, 3);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(selectedArtwork);
    }
  };

  const handleAddToWishlist = () => {
    addToWishlist(selectedArtwork);
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity(prev => Math.max(1, prev - 1));
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => setCurrentPage('shop')}
            className="text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Gallery
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Main Image */}
            <div className="relative">
              <ImageWithFallback
                src={currentImages[selectedImageIndex]}
                alt={selectedArtwork.title}
                className="w-full h-auto rounded-lg shadow-spiritual"
              />
            </div>

            {/* Image Thumbnails */}
            {currentImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {currentImages.map((image, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedImageIndex === index 
                        ? 'border-accent shadow-glow-accent-soft' 
                        : 'border-transparent hover:border-accent/50'
                    }`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${selectedArtwork.title} view ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            )}

            {/* Certificate badge */}
            <div className="flex items-center gap-2 p-4 bg-accent/10 rounded-lg border border-accent/20">
              <Award className="h-5 w-5 text-accent" />
              <span className="text-sm text-foreground">Certificate of Authenticity included</span>
            </div>
          </motion.div>

          {/* Details Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Title and Price */}
            <div>
              <Badge variant="secondary" className="mb-4">
                {selectedArtwork.category}
              </Badge>
              <h1 className="text-4xl md:text-5xl font-serif mb-4">
                {selectedArtwork.title}
              </h1>
              <p className="text-3xl font-serif text-gradient-gold mb-6">
                ₹{selectedArtwork.price.toLocaleString()}
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xl font-serif mb-3">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {selectedArtwork.description}
              </p>
            </div>

            {/* Artwork Story */}
            <div>
              <h3 className="text-xl font-serif mb-3">The Story</h3>
              <p className="text-muted-foreground leading-relaxed">
                {selectedArtwork.story}
              </p>
            </div>

            <Separator />

            {/* Specifications */}
            <div className="space-y-4">
              <h3 className="text-xl font-serif">Specifications</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Palette className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Medium</p>
                    <p className="font-medium">{selectedArtwork.medium}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Ruler className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Dimensions</p>
                    <p className="font-medium">{selectedArtwork.size}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Year</p>
                    <p className="font-medium">2024</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="h-5 w-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Authenticity</p>
                    <p className="font-medium">Certified Original</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Quantity Selector */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Quantity</Label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  className="h-10 w-10 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-medium min-w-[3rem] text-center">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={increaseQuantity}
                  className="h-10 w-10 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={handleAddToCart}
                  className="flex-1 bg-accent hover:bg-accent/90 text-primary"
                >
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={handleAddToWishlist}
                  className="flex-1 border-accent text-accent hover:bg-accent hover:text-primary cursor-pointer"
                >
                  <Heart className={`h-5 w-5 mr-2 ${isInWishlist(selectedArtwork.id) ? 'fill-current' : ''}`} />
                  {isInWishlist(selectedArtwork.id) ? 'In Wishlist' : 'Save to Wishlist'}
                </Button>
              </div>
              
              <Button 
                variant="ghost" 
                size="lg"
                className="w-full text-muted-foreground hover:text-primary"
              >
                <Share2 className="h-5 w-5 mr-2" />
                Share this artwork
              </Button>
            </div>

            {/* Shipping Info */}
            <div className="p-4 bg-muted/30 rounded-lg space-y-2">
              <h4 className="font-medium">Shipping & Handling</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Free shipping within India</li>
                <li>• Carefully packaged with protective materials</li>
                <li>• 7-14 business days delivery</li>
                <li>• International shipping available</li>
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Artworks */}
        {relatedArtworks.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20"
          >
            <h2 className="text-3xl font-serif mb-8 text-center">Similar Artworks</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArtworks.map((artwork) => (
                <ProductCard key={artwork.id} artwork={artwork} />
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
}