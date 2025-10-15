import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AuthModal } from "./components/AuthModal";
import { AppProvider, useApp } from "./contexts/AppContext";
import { HomePage } from "./pages/HomePage";
import { ShopPage } from "./pages/ShopPage";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { ContactPage } from "./pages/ContactPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { ProfilePage } from "./pages/ProfilePage";
import { OrdersPage } from "./pages/OrdersPage";
import { WishlistPage } from "./pages/WishlistPage";
import { ProjectPage } from "./pages/ProjectPage";
import { ProjectsListPage } from "./pages/ProjectsListPage";
import { CommunityPage } from "./pages/CommunityPage";
import { ExhibitionPage } from "./pages/ExhibitionPage";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { ArtistProfilePage } from "./pages/ArtistProfilePage";
import { Toaster } from "./components/ui/sonner";

function AppContent() {
  const { currentPage, setCurrentPage } = useApp();

  // Check URL parameters for page routing (for opening in new tabs)
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const page = urlParams.get('page');
    if (page) {
      setCurrentPage(page);
    }
  }, [setCurrentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'product-details':
        return <ProductDetailsPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'contact':
        return <ContactPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'profile':
        return <ProfilePage />;
      case 'orders':
        return <OrdersPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'project':
        return <ProjectPage />;
      case 'projects-list':
        return <ProjectsListPage />;
      case 'community':
        return <CommunityPage />;
      case 'exhibition':
        return <ExhibitionPage />;
      case 'admin':
        return <AdminDashboardPage />;
      case 'artist-profile':
        return <ArtistProfilePage />;
      case 'art-ai':
        return <div className="min-h-screen pt-32 pb-20 px-4 text-center">
          <h1 className="text-4xl text-primary mb-4">Art AI</h1>
          <p className="text-muted-foreground">Coming Soon...</p>
        </div>;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {renderPage()}
      </main>
      <Footer />
      <AuthModal />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}