import { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';
import { useEffect } from "react";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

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
  isAdmin?: boolean;
  isArtist?: boolean;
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

export interface Artist {
  id: string;
  name: string;
  email: string;
  specialty: string;
  bio: string;
  artworks: number;
  followers: string;
  featured: boolean;
  coverImage: string;
  profileImage: string;
  following?: boolean;
  portfolio: Artwork[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  deadline: string;
  budget: string;
  clientName: string;
  clientEmail: string;
  status: 'pending' | 'in-progress' | 'completed';
  applications: ProjectApplication[];
  createdAt: string;
}

export interface ProjectApplication {
  id: string;
  artistId: string;
  artistName: string;
  projectId: string;
  message: string;
  createdAt: string;
}

export interface Exhibition {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  image: string;
  featured: boolean;
  attendees: number;
  registered?: boolean;
}

interface AppContextType {
  // Navigation
  currentPage: string;
  setCurrentPage: (page: string) => void;
  selectedArtwork: Artwork | null;
  setSelectedArtwork: (artwork: Artwork | null) => void;
  selectedArtist: Artist | null;
  setSelectedArtist: (artist: Artist | null) => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;

  // Authentication
  user: User | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  toggleLogin: () => void;
  toggleAdmin: () => void;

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

  // Artists
  artists: Artist[];
  followArtist: (artistId: string) => void;

  // Projects
  projects: Project[];
  createProject: (project: Omit<Project, 'id' | 'applications' | 'createdAt'>) => void;
  applyToProject: (projectId: string, message: string) => void;
  updateProjectStatus: (projectId: string, status: Project['status']) => void;

  // Exhibitions
  exhibitions: Exhibition[];
  registerForExhibition: (exhibitionId: string) => void;

  //Artwork / Products
  allArtworks: Artwork[];
  setAllArtworks: (artworks: Artwork[]) => void;

  // UI State
  showLoginModal: boolean;
  setShowLoginModal: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  // Navigation state
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Authentication state
  const [user, setUser] = useState<User | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Cart state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Wishlist state
  const [wishlistItems, setWishlistItems] = useState<Artwork[]>([]);

  // Orders state
  const [orders, setOrders] = useState<Order[]>([]);

  // Artists state
  const [artists, setArtists] = useState<Artist[]>(mockArtists);

  // Projects state
  const [projects, setProjects] = useState<Project[]>([]);

  // Exhibitions state
  const [exhibitions, setExhibitions] = useState<Exhibition[]>(mockExhibitions);

  // 🔹 Artworks state
  const [allArtworks, setAllArtworks] = useState<Artwork[]>([]);


  const isLoggedIn = !!user;
  const isAdmin = !!user?.isAdmin;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${SERVER_URL}/api/auth/me`, {
          credentials: "include", // sends cookie
        });
        if (res.ok) {
          const data = await res.json();
          setUser({
            id: data._id,
            name: data.name,
            email: data.email,
            avatar: data.avatar,
            isAdmin: data.isAdmin || false,
          });
        }
      } catch (err) {
        console.error("User fetch failed:", err);
      }
    };

    fetchUser();
  }, []);


  // Authentication functions
  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - in real app, this would call an API
    if (email && password) {
      // Check if admin login
      const isAdminLogin = email === 'admin@bhavitavyakala.com';

      const mockUser: User = {
        id: isAdminLogin ? 'admin-1' : '1',
        name: isAdminLogin ? 'Admin User' : 'Art Enthusiast',
        email: email,
        address: '123 Art Street, Creative City',
        phone: '+91 98765 43210',
        isAdmin: isAdminLogin
      };
      setUser(mockUser);
      setShowLoginModal(false);
      toast.success(isAdminLogin ? 'Admin login successful!' : 'Successfully logged in!');
      return true;
    }
    toast.error('Invalid credentials');
    return false;
  };

  // const logout = () => {
  //   setUser(null);
  //   setCartItems([]);
  //   setWishlistItems([]);
  //   setOrders([]);
  //   toast.success('Successfully logged out!');
  // };

  const logout = async () => {
    await fetch(`${SERVER_URL}/api/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
    setUser(null);
    setCartItems([]);
    setWishlistItems([]);
    setOrders([]);
    toast.success("Successfully logged out!");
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

  // const toggleLogin = () => {
  //   if (isLoggedIn) {
  //     // Logout
  //     setUser(null);
  //     setCartItems([]);
  //     setWishlistItems([]);
  //     setOrders([]);
  //     toast.success('Logged out successfully!');
  //   } else {
  //     // Login as Demo User
  //     const demoUser: User = {
  //       id: 'demo',
  //       name: 'Demo User',
  //       email: 'demo@bhavitavyakala.com',
  //       address: '123 Art Street, Mumbai, Maharashtra, India - 400001',
  //       phone: '+91 9876543210',
  //       totalSpent: 0
  //     };
  //     setUser(demoUser);
  //     toast.success('Welcome, Demo User!');
  //   }
  // };

  const toggleLogin = () => {
    if (isLoggedIn) {
      // Logout from backend
      fetch(`${SERVER_URL}/api/auth/logout`, {
        method: "POST",
        credentials: "include",
      }).then(() => {
        setUser(null);
        toast.success("Logged out successfully!");
      });
    } else {
      // Open Google OAuth login
      window.open(`${SERVER_URL}/api/auth/google`, "_self");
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

  // Admin function
  const toggleAdmin = () => {
    if (user) {
      setUser({ ...user, isAdmin: !user.isAdmin });
      toast.success(user.isAdmin ? 'Admin mode disabled' : 'Admin mode enabled');
    }
  };

  // Artist functions
  const followArtist = (artistId: string) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    setArtists(prev => prev.map(artist =>
      artist.id === artistId ? { ...artist, following: !artist.following } : artist
    ));
    const artist = artists.find(a => a.id === artistId);
    toast.success(artist?.following ? 'Unfollowed artist' : 'Following artist!');
  };

  // Project functions
  const createProject = (project: Omit<Project, 'id' | 'applications' | 'createdAt'>) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    const newProject: Project = {
      ...project,
      id: `PRJ-${Date.now()}`,
      applications: [],
      createdAt: new Date().toISOString()
    };
    setProjects(prev => [newProject, ...prev]);
    toast.success('Project request submitted successfully!');
  };

  const applyToProject = (projectId: string, message: string) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    if (!user?.isArtist) {
      toast.error('Only artists can apply to projects');
      return;
    }
    const application: ProjectApplication = {
      id: `APP-${Date.now()}`,
      artistId: user.id,
      artistName: user.name,
      projectId,
      message,
      createdAt: new Date().toISOString()
    };
    setProjects(prev => prev.map(project =>
      project.id === projectId
        ? { ...project, applications: [...project.applications, application] }
        : project
    ));
    toast.success('Application submitted successfully!');
  };

  const updateProjectStatus = (projectId: string, status: Project['status']) => {
    setProjects(prev => prev.map(project =>
      project.id === projectId ? { ...project, status } : project
    ));
    toast.success('Project status updated');
  };

  // Exhibition functions
  const registerForExhibition = (exhibitionId: string) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    setExhibitions(prev => prev.map(exhibition =>
      exhibition.id === exhibitionId
        ? { ...exhibition, registered: !exhibition.registered, attendees: exhibition.registered ? exhibition.attendees - 1 : exhibition.attendees + 1 }
        : exhibition
    ));
    const exhibition = exhibitions.find(e => e.id === exhibitionId);
    toast.success(exhibition?.registered ? 'Registration cancelled' : 'Successfully registered for event!');
  };

  return (
    <AppContext.Provider value={{
      // Navigation
      currentPage,
      setCurrentPage,
      selectedArtwork,
      setSelectedArtwork,
      selectedArtist,
      setSelectedArtist,
      selectedProject,
      setSelectedProject,

      // Authentication
      user,
      isLoggedIn,
      isAdmin,
      login,
      logout,
      register,
      toggleLogin,
      toggleAdmin,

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

      // Artists
      artists,
      followArtist,

      // Projects
      projects,
      createProject,
      applyToProject,
      updateProjectStatus,

      // Exhibitions
      exhibitions,
      registerForExhibition,

      // 🔹 Artworks
      allArtworks,
      setAllArtworks,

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

// Mock data
const mockArtists: Artist[] = [
  {
    id: "artist-1",
    name: "Priya Sharma",
    email: "priya@bhavitavyakala.com",
    specialty: "Madhubani & Mithila Art",
    bio: "Traditional artist specializing in Bihar's ancient Madhubani painting style with contemporary themes.",
    artworks: 42,
    followers: "2.3k",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1577083552792-a0d461cb1dd6?w=800&auto=format&fit=crop",
    profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
    portfolio: []
  },
  {
    id: "artist-2",
    name: "Arjun Patel",
    email: "arjun@bhavitavyakala.com",
    specialty: "Contemporary Mythological",
    bio: "Blending modern techniques with timeless stories of gods and goddesses.",
    artworks: 35,
    followers: "1.8k",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop",
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop",
    portfolio: []
  },
  {
    id: "artist-3",
    name: "Kavya Menon",
    email: "kavya@bhavitavyakala.com",
    specialty: "Tanjore Paintings",
    bio: "Master of traditional South Indian Tanjore art with gold foil embellishments.",
    artworks: 28,
    followers: "1.5k",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&auto=format&fit=crop",
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop",
    portfolio: []
  }
];

const mockExhibitions: Exhibition[] = [
  {
    id: "exh-1",
    title: "Divine Visions: A Contemporary Mythological Exhibition",
    description: "Experience the fusion of traditional mythology with modern artistic expression.",
    date: "March 15-25, 2025",
    time: "10:00 AM - 8:00 PM",
    location: "National Gallery of Modern Art, New Delhi",
    image: "https://images.unsplash.com/photo-1577083552792-a0d461cb1dd6?w=800&auto=format&fit=crop",
    featured: true,
    attendees: 240,
    registered: false
  },
  {
    id: "exh-2",
    title: "Sacred Canvas: Traditional Art Workshop",
    description: "Three-day intensive workshop on Madhubani and Warli painting techniques.",
    date: "April 5-7, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Bhavitavya Kala Art Studio, Mumbai",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop",
    featured: true,
    attendees: 45,
    registered: false
  }
];