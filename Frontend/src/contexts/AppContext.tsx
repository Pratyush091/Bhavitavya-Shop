import { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';

export interface Artwork {
  id: string;
  title: string;
  price: number;
  image: string;
  images?: string[]; // Multiple images for product details
  category: string;
  medium: string;
  size: string;
  description: string;
  story: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  address?: string;
  phone?: string;
  avatar?: string;
  totalSpent?: number;
}

export interface CartItem {
  artwork: Artwork;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'placed' | 'processing' | 'delivering' | 'delivered';
  date: string;
  address: string;
}

interface AppContextType {
  // Navigation
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedArtwork: Artwork | null;
  setSelectedArtwork: (artwork: Artwork | null) => void;
  
  // Authentication
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  toggleLogin: () => void;
  
  // Cart Management
  cartItems: CartItem[];
  addToCart: (artwork: Artwork, requireAuth?: boolean) => void;
  removeFromCart: (artworkId: string) => void;
  updateCartQuantity: (artworkId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  
  // Wishlist
  wishlistItems: Artwork[];
  addToWishlist: (artwork: Artwork, requireAuth?: boolean) => void;
  removeFromWishlist: (artworkId: string) => void;
  isInWishlist: (artworkId: string) => boolean;
  
  // Orders
  orders: Order[];
  placeOrder: (items: CartItem[], total: number, address: string) => string;
  
  // UI State
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Navigation state
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  
  // Authentication state
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  
  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  
  // Wishlist state
  const [wishlistItems, setWishlistItems] = useState<Artwork[]>([]);
  
  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);

  const isLoggedIn = !!user;

  // Authentication functions
  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - in real app, this would call an API
    if (email && password) {
      const mockUser: User = {
        id: '1',
        name: 'Art Enthusiast',
        email: email,
        address: '123 Art Street, Creative City',
        phone: '+91 98765 43210'
      };
      setUser(mockUser);
      setShowLoginModal(false);
      toast.success('Successfully logged in!');
      return true;
    }
    toast.error('Invalid credentials');
    return false;
  };

  const logout = () => {
    setUser(null);
    setCartItems([]);
    setWishlistItems([]);
    setOrders([]);
    toast.success('Successfully logged out!');
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    // Mock registration
    if (name && email && password) {
      const mockUser: User = {
        id: '1',
        name: name,
        email: email,
        address: '',
        phone: ''
      };
      setUser(mockUser);
      setShowLoginModal(false);
      toast.success('Account created successfully!');
      return true;
    }
    toast.error('Please fill all fields');
    return false;
  };

  const toggleLogin = () => {
    if (isLoggedIn) {
      // Logout
      setUser(null);
      setCartItems([]);
      setWishlistItems([]);
      setOrders([]);
      toast.success('Logged out successfully!');
    } else {
      // Login as Demo User
      const demoUser: User = {
        id: 'demo',
        name: 'Demo User',
        email: 'demo@bhavitavyakala.com',
        address: '123 Art Street, Mumbai, Maharashtra, India - 400001',
        phone: '+91 9876543210',
        totalSpent: 0
      };
      setUser(demoUser);
      toast.success('Welcome, Demo User!');
    }
  };

  // Cart functions
  const addToCart = (artwork: Artwork, requireAuth = true) => {
    if (requireAuth && !isLoggedIn) {
      setShowLoginModal(true);
      return;
    }

    setCartItems(prev => {
      const existingItem = prev.find(item => item.artwork.id === artwork.id);
      if (existingItem) {
        return prev.map(item =>
          item.artwork.id === artwork.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { artwork, quantity: 1 }];
    });
    toast.success('Added to cart!');
  };

  const removeFromCart = (artworkId: string) => {
    setCartItems(prev => prev.filter(item => item.artwork.id !== artworkId));
    toast.success('Removed from cart');
  };

  const updateCartQuantity = (artworkId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(artworkId);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.artwork.id === artworkId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotal = () => {
    return cartItems.reduce((total, item) => total + (item.artwork.price * item.quantity), 0);
  };

  // Wishlist functions
  const addToWishlist = (artwork: Artwork, requireAuth = true) => {
    if (requireAuth && !isLoggedIn) {
      setShowLoginModal(true);
      return;
    }

    if (!wishlistItems.find(item => item.id === artwork.id)) {
      setWishlistItems(prev => [...prev, artwork]);
      toast.success('Added to wishlist!');
    } else {
      toast.info('Already in wishlist');
    }
  };

  const removeFromWishlist = (artworkId: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== artworkId));
    toast.success('Removed from wishlist');
  };

  const isInWishlist = (artworkId: string) => {
    return wishlistItems.some(item => item.id === artworkId);
  };

  // Orders functions
  const placeOrder = (items: CartItem[], total: number, address: string): string => {
    const orderId = `ORD-${Date.now()}`;
    const newOrder: Order = {
      id: orderId,
      items,
      total,
      status: 'placed',
      date: new Date().toISOString(),
      address
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    
    // Auto-update order status after some time (mock)
    setTimeout(() => {
      setOrders(prev => prev.map(order => 
        order.id === orderId ? { ...order, status: 'delivering' } : order
      ));
    }, 5000);
    
    return orderId;
  };

  return (
    <AppContext.Provider value={{
      // Navigation
      currentPage,
      setCurrentPage,
      selectedArtwork,
      setSelectedArtwork,
      
      // Authentication
      user,
      isLoggedIn,
      login,
      logout,
      register,
      toggleLogin,
      
      // Cart
      cartItems,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      getCartTotal,
      
      // Wishlist
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      
      // Orders
      orders,
      placeOrder,
      
      // UI State
      showLoginModal,
      setShowLoginModal
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}