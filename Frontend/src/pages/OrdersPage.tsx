import { motion } from 'framer-motion';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { useApp } from '../contexts/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft, Package, Truck, CheckCircle, Clock, Eye } from 'lucide-react';

export function OrdersPage() {
  const { orders, setCurrentPage, setSelectedArtwork, user } = useApp();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'placed':
        return <Clock className="h-4 w-4" />;
      case 'processing':
        return <Package className="h-4 w-4" />;
      case 'delivering':
        return <Truck className="h-4 w-4" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'placed':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'delivering':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewItem = (artworkId: string) => {
    // Find the artwork from any order
    for (const order of orders) {
      const artwork = order.items.find(item => item.artwork.id === artworkId)?.artwork;
      if (artwork) {
        setSelectedArtwork(artwork);
        setCurrentPage('product-details');
        return;
      }
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen pt-20 pb-16 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <CardTitle>Access Denied</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              Please login to view your orders.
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
          <h1 className="text-4xl font-serif">My Orders</h1>
          <p className="text-muted-foreground mt-2">
            {orders.length === 0 ? 'No orders yet' : `${orders.length} ${orders.length === 1 ? 'order' : 'orders'} found`}
          </p>
        </motion.div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <Package className="h-24 w-24 mx-auto mb-8 text-muted-foreground" />
            <h2 className="text-2xl font-serif mb-4">No Orders Yet</h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              You haven't placed any orders yet. Start exploring our beautiful collection and make your first purchase!
            </p>
            <Button onClick={() => setCurrentPage('shop')} size="lg">
              Start Shopping
            </Button>
          </motion.div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            {orders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardHeader>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <CardTitle className="text-lg">Order {order.id}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Placed on {new Date(order.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={`${getStatusColor(order.status)} flex items-center gap-1`}>
                          {getStatusIcon(order.status)}
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </Badge>
                        <span className="font-serif text-lg text-gradient-gold">
                          ₹{order.total.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    {/* Order Items */}
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.artwork.id} className="flex gap-4 p-3 bg-muted/50 rounded-lg">
                          <ImageWithFallback
                            src={item.artwork.image}
                            alt={item.artwork.title}
                            className="w-16 h-16 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                            onClick={() => handleViewItem(item.artwork.id)}
                          />
                          <div className="flex-1">
                            <h4 
                              className="font-medium cursor-pointer hover:text-primary transition-colors"
                              onClick={() => handleViewItem(item.artwork.id)}
                            >
                              {item.artwork.title}
                            </h4>
                            <Badge variant="secondary" className="text-xs mt-1">
                              {item.artwork.category}
                            </Badge>
                            <div className="flex justify-between items-center mt-2">
                              <span className="text-sm text-muted-foreground">
                                {item.artwork.medium} • {item.artwork.size}
                              </span>
                              <div className="text-right">
                                <div className="text-sm text-muted-foreground">Qty: {item.quantity}</div>
                                <div className="font-medium">
                                  ₹{(item.artwork.price * item.quantity).toLocaleString()}
                                </div>
                              </div>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleViewItem(item.artwork.id)}
                            className="self-start"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                    
                    <Separator />
                    
                    {/* Delivery Address */}
                    <div className="text-sm">
                      <h5 className="font-medium mb-1">Delivery Address:</h5>
                      <p className="text-muted-foreground">{order.address}</p>
                    </div>
                    
                    {/* Order Status Timeline */}
                    <div className="flex items-center gap-4 text-sm pt-2">
                      <div className={`flex items-center gap-1 ${
                        ['placed', 'processing', 'delivering', 'delivered'].includes(order.status) 
                          ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        <Clock className="h-3 w-3" />
                        Placed
                      </div>
                      <div className={`w-4 h-0.5 ${
                        ['processing', 'delivering', 'delivered'].includes(order.status) 
                          ? 'bg-primary' : 'bg-border'
                      }`}></div>
                      <div className={`flex items-center gap-1 ${
                        ['processing', 'delivering', 'delivered'].includes(order.status) 
                          ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        <Package className="h-3 w-3" />
                        Processing
                      </div>
                      <div className={`w-4 h-0.5 ${
                        ['delivering', 'delivered'].includes(order.status) 
                          ? 'bg-primary' : 'bg-border'
                      }`}></div>
                      <div className={`flex items-center gap-1 ${
                        ['delivering', 'delivered'].includes(order.status) 
                          ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        <Truck className="h-3 w-3" />
                        Delivering
                      </div>
                      <div className={`w-4 h-0.5 ${
                        order.status === 'delivered' ? 'bg-primary' : 'bg-border'
                      }`}></div>
                      <div className={`flex items-center gap-1 ${
                        order.status === 'delivered' ? 'text-primary' : 'text-muted-foreground'
                      }`}>
                        <CheckCircle className="h-3 w-3" />
                        Delivered
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}