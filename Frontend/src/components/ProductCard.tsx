import { motion } from 'framer-motion';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Heart, ShoppingBag } from 'lucide-react';
import { Artwork } from '../contexts/AppContext';
import { useApp } from '../contexts/AppContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  artwork: Artwork;
  className?: string;
}

export function ProductCard({ artwork, className = '' }: ProductCardProps) {
  const { setCurrentPage, setSelectedArtwork, addToCart } = useApp();

  const handleViewDetails = () => {
    setSelectedArtwork(artwork);
    setCurrentPage('product-details');
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(artwork);
  };

  return (
    <motion.div
      onClick={handleViewDetails}
      className={`group cursor-pointer ${className}`}
    >
      <Card className="overflow-hidden bg-card border-border/40 hover:border-accent/30 hover:shadow-spiritual-hover transition-all duration-500 rounded-xl cursor-pointer">
        <div className="relative overflow-hidden rounded-t-xl">
          <ImageWithFallback
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-80 object-cover transition-all duration-500 group-hover:brightness-105"
          />
          
          {/* Overlay with actions */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-400">
            <div className="absolute bottom-4 left-4 right-4 flex gap-3">
              <Button 
                onClick={handleViewDetails}
                className="flex-1 bg-white/95 text-foreground hover:bg-white hover:shadow-lg transition-all duration-300 rounded-lg backdrop-blur-sm"
              >
                View Details
              </Button>
              <Button 
                size="icon" 
                variant="outline"
                onClick={handleAddToCart}
                className="bg-white/95 border-white/50 hover:bg-accent hover:border-accent hover:text-accent-foreground transition-all duration-300 rounded-lg backdrop-blur-sm"
              >
                <ShoppingBag className="h-4 w-4" />
              </Button>
              <Button 
                size="icon" 
                variant="outline"
                className="bg-white/95 border-white/50 hover:bg-red-500 hover:border-red-500 hover:text-white transition-all duration-300 rounded-lg backdrop-blur-sm"
              >
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="px-4 py-2 bg-accent/95 text-accent-foreground text-sm font-medium rounded-lg backdrop-blur-sm shadow-sm">
              {artwork.category}
            </span>
          </div>
        </div>

        <div className="p-7 space-y-4 bg-gradient-to-b from-card to-card/80">
          <h3 className="font-serif text-xl text-foreground group-hover:text-primary transition-colors duration-400 leading-tight">
            {artwork.title}
          </h3>
          
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1 flex-1">
              <p className="text-sm font-medium text-muted-foreground">{artwork.medium}</p>
              <p className="text-sm text-muted-foreground">{artwork.size}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-serif text-gradient-gold font-semibold">
                ₹{artwork.price.toLocaleString()}
              </p>
            </div>
          </div>

          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
            {artwork.description}
          </p>
        </div>
      </Card>
    </motion.div>
  );
}