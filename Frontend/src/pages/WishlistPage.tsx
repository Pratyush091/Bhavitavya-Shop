import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useApp } from '../contexts/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, Heart, ShoppingCart, Eye, Trash2 } from 'lucide-react';

export function WishlistPage() {
  const { 
    wishlistItems, 
    setCurrentPage, 
    setSelectedArtwork, 
    user,
    removeFromWishlist,
    addToCart,
    cartItems
  } = useApp();

  const handleViewItem = (artwork: any) => {
    setSelectedArtwork(artwork);
    setCurrentPage('product-details');
  };

  const isInCart = (artworkId: string) => {
    return cartItems.some(item => item.artwork.id === artworkId);
  };

  if (!user) {
    return (
      <div className="min-h-screen pt-20 pb-16 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Please login to view your wishlist.
            </p>
            <Button onClick={() => setCurrentPage('home')}>
              Go to Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => setCurrentPage('home')}
            className="mb-4 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-4xl font-serif">My Wishlist</h1>
          <p className="text-muted-foreground mt-2">
            {wishlistItems.length === 0 
              ? 'No items in your wishlist yet' 
              : `${wishlistItems.length} ${wishlistItems.length === 1 ? 'item' : 'items'} in your wishlist`
            }
          </p>
        </motion.div>

        {/* Empty State */}
        {wishlistItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <Heart className="h-24 w-24 mx-auto mb-8 text-muted-foreground" />
            <h2 className="text-2xl font-serif mb-4">Your Wishlist is Empty</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Save your favorite artworks to your wishlist by clicking the heart icon on any artwork.
            </p>
            <Button onClick={() => setCurrentPage('shop')} size="lg">
              Explore Artworks
            </Button>
          </motion.div>
        ) : (
          /* Wishlist Items Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group hover:shadow-spiritual-hover transition-all duration-300">
                  <CardContent className="p-0">
                    {/* Image */}
                    <div className="relative overflow-hidden">
                      <ImageWithFallback
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                        onClick={() => handleViewItem(artwork)}
                      />
                      
                      {/* Action Buttons Overlay */}
                      <div className="absolute top-4 right-4 flex flex-col gap-2">
                        <Button
                          variant="secondary"
                          size="icon"
                          className="h-9 w-9 bg-white/90 hover:bg-white shadow-md"
                          onClick={() => handleViewItem(artwork)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="h-9 w-9 bg-white/90 hover:bg-white shadow-md text-destructive hover:text-destructive"
                          onClick={() => removeFromWishlist(artwork.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <div className="mb-3">
                        <h3 
                          className="text-lg font-serif cursor-pointer hover:text-primary transition-colors line-clamp-2"
                          onClick={() => handleViewItem(artwork)}
                        >
                          {artwork.title}
                        </h3>
                        <Badge variant="secondary" className="mt-1">
                          {artwork.category}
                        </Badge>
                      </div>
                      
                      <div className="mb-3">
                        <p className="text-sm text-muted-foreground">
                          {artwork.medium} • {artwork.size}
                        </p>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {artwork.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-serif text-gradient-gold">
                          ₹{artwork.price.toLocaleString()}
                        </span>
                        
                        <Button
                          size="sm"
                          className="bg-accent hover:bg-accent/90 text-primary"
                          onClick={() => addToCart(artwork, false)}
                          disabled={isInCart(artwork.id)}
                        >
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          {isInCart(artwork.id) ? 'In Cart' : 'Add to Cart'}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        {wishlistItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <Card className="inline-block">
              <CardContent className="p-6">
                <h3 className="text-lg font-serif mb-4">Quick Actions</h3>
                <div className="flex gap-4">
                  <Button 
                    variant="outline"
                    onClick={() => setCurrentPage('shop')}
                  >
                    Continue Shopping
                  </Button>
                  <Button 
                    className="bg-accent hover:bg-accent/90 text-primary"
                    onClick={() => {
                      // Add all wishlist items to cart
                      wishlistItems.forEach(artwork => {
                        if (!isInCart(artwork.id)) {
                          addToCart(artwork, false);
                        }
                      });
                    }}
                  >
                    Add All to Cart
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}