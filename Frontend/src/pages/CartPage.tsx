import { motion } from "framer-motion";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { useApp } from "../contexts/AppContext";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { ShoppingBag, Plus, Minus, Trash2, ArrowLeft, CheckCircle } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { PaymentButton } from "../components/PaymentButton";
import { useState } from "react";

export function CartPage() {
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const {
    cartItems,
    updateCartQuantity,
    removeFromCart,
    getCartTotal,
    setCurrentPage,
    setSelectedArtwork,
    isLoggedIn,
    setShowLoginModal,
  } = useApp();

  // ✅ Show success screen immediately when paymentSuccess is true
  if (paymentSuccess) {
    return (
      <div className="min-h-screen pt-20 pb-16">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <CheckCircle className="h-24 w-24 mx-auto mb-8 text-green-600" />
            <h1 className="text-3xl font-serif mb-4">Payment Successful!</h1>
            <p className="text-muted-foreground mb-2">
              Your order has been placed successfully.
            </p>

            <div className="flex gap-4 justify-center">
              <Button onClick={() => setCurrentPage("orders")} size="lg">
                View Orders
              </Button>
              <Button variant="outline" onClick={() => setCurrentPage("shop")} size="lg">
                Continue Shopping
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ✅ Login check (after success check)
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-20 pb-16 flex items-center justify-center">
        <Card className="max-w-md w-full mx-4">
          <CardHeader className="text-center">
            <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <CardTitle>Please Login</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-muted-foreground">
              You need to be logged in to view your cart.
            </p>
            <Button onClick={() => setShowLoginModal(true)}>Login to Continue</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ✅ Empty cart check
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center py-16"
          >
            <ShoppingBag className="h-24 w-24 mx-auto mb-8 text-muted-foreground" />
            <h1 className="text-3xl font-serif mb-4">Your Cart is Empty</h1>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Discover our beautiful collection of spiritual and contemporary art pieces.
            </p>
            <Button onClick={() => setCurrentPage("shop")} size="lg">
              Continue Shopping
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  const total = getCartTotal();

  // ✅ Normal cart screen
  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Button
            variant="ghost"
            onClick={() => setCurrentPage("shop")}
            className="mb-4 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Continue Shopping
          </Button>
          <h1 className="text-4xl font-serif">Shopping Cart</h1>
          <p className="text-muted-foreground mt-2">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item, index) => (
              <motion.div
                key={item.artwork.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row gap-6">
                      <div className="flex-shrink-0">
                        <ImageWithFallback
                          src={item.artwork.image}
                          alt={item.artwork.title}
                          className="w-full sm:w-32 h-32 object-cover rounded-lg shadow-spiritual cursor-pointer hover:opacity-80 transition-opacity"
                          onClick={() => {
                            setSelectedArtwork(item.artwork);
                            setCurrentPage("product-details");
                          }}
                        />
                      </div>

                      <div className="flex-1 space-y-4">
                        <div>
                          <h3
                            className="text-xl font-serif cursor-pointer hover:text-primary transition-colors"
                            onClick={() => {
                              setSelectedArtwork(item.artwork);
                              setCurrentPage("product-details");
                            }}
                          >
                            {item.artwork.title}
                          </h3>
                          <Badge variant="secondary" className="mt-1">
                            {item.artwork.category}
                          </Badge>
                          <p className="text-sm text-muted-foreground mt-2">
                            {item.artwork.medium} • {item.artwork.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() =>
                                updateCartQuantity(item.artwork.id, item.quantity - 1)
                              }
                              disabled={item.quantity <= 1}
                              className="h-8 w-8"
                            >
                              <Minus className="h-4 w-4" />
                            </Button>
                            <span className="font-medium min-w-[2rem] text-center">
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() =>
                                updateCartQuantity(item.artwork.id, item.quantity + 1)
                              }
                              className="h-8 w-8"
                            >
                              <Plus className="h-4 w-4" />
                            </Button>
                          </div>

                          <div className="text-right">
                            <p className="text-xl font-serif text-gradient-gold">
                              ₹{(item.artwork.price * item.quantity).toLocaleString()}
                            </p>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeFromCart(item.artwork.id)}
                              className="text-destructive hover:text-destructive mt-1"
                            >
                              <Trash2 className="h-4 w-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>₹{Math.round(total * 0.18).toLocaleString()}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex justify-between text-lg font-serif">
                  <span>Total</span>
                  <span className="text-gradient-gold">
                    ₹{Math.round(total * 1.18).toLocaleString()}
                  </span>
                </div>

                {/* ✅ Pass callback here */}
                <PaymentButton onPaymentSuccess={() => setPaymentSuccess(true)} />

                <div className="text-xs text-muted-foreground text-center">
                  <p>• Free shipping within India</p>
                  <p>• 7-14 business days delivery</p>
                  <p>• Certificate of authenticity included</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
