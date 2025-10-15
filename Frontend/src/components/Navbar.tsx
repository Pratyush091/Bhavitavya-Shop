import { useState } from "react";
import { Menu, X, ShoppingBag, User, LogOut, Settings, Package, Heart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { useApp } from "../contexts/AppContext";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { 
    currentPage, 
    setCurrentPage, 
    cartItems, 
    user, 
    isLoggedIn,
    isAdmin,
    logout, 
    setShowLoginModal,
    toggleLogin
  } = useApp();

  const handleCartClick = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
    } else {
      setCurrentPage('cart');
    }
  };

  const handleProfileAction = (action: string) => {
    setCurrentPage(action);
  };

  const navItems = [
    { name: "Home", page: "home" },
    { name: "Gallery", page: "shop" },
    { name: "Project", page: "project" },
    { name: "Community", page: "community" },
    { name: "Exhibition", page: "exhibition" },
    { name: "Art AI", page: "art-ai" },
    { name: "Portfolio", page: "portfolio" },
    { name: "Contact", page: "contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-background/90 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-serif text-primary">
              Bhavitavya Kala
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setCurrentPage(item.page)}
                  className={`transition-colors duration-200 relative group cursor-pointer ${
                    currentPage === item.page 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {item.name}
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-accent transition-all duration-300 ${
                    currentPage === item.page ? "w-full" : "w-0 group-hover:w-full"
                  }`}></span>
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Login Toggle */}
            <div className="flex items-center space-x-2">
              <Label htmlFor="desktop-login-toggle" className="text-sm text-muted-foreground">
                {isLoggedIn ? 'On' : 'Off'}
              </Label>
              <Switch
                id="desktop-login-toggle"
                checked={isLoggedIn}
                onCheckedChange={toggleLogin}
                className="cursor-pointer"
              />
            </div>
            
            {/* Profile/Login Button */}
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="cursor-pointer">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <div className="px-3 py-2">
                    <p className="text-sm font-medium">{user?.name}</p>
                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => handleProfileAction('profile')} className="cursor-pointer">
                    <Settings className="h-4 w-4 mr-2" />
                    Profile Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleProfileAction('orders')} className="cursor-pointer">
                    <Package className="h-4 w-4 mr-2" />
                    My Orders
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleProfileAction('wishlist')} className="cursor-pointer">
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </DropdownMenuItem>
                  {isAdmin && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleProfileAction('admin')} className="cursor-pointer">
                        <Settings className="h-4 w-4 mr-2" />
                        Admin Dashboard
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowLoginModal(true)}
                className="cursor-pointer"
              >
                <User className="h-5 w-5" />
              </Button>
            )}

            {/* Cart Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative cursor-pointer"
              onClick={handleCartClick}
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItems.length > 0 && (
                <Badge 
                  variant="default" 
                  className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent text-primary"
                >
                  {cartItems.length}
                </Badge>
              )}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="cursor-pointer"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-background border-b border-border">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => {
                  setCurrentPage(item.page);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 text-base font-medium transition-colors duration-200 cursor-pointer ${
                  currentPage === item.page 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {item.name}
              </button>
            ))}
            
            <div className="flex items-center justify-between px-3 py-2">
              <div className="flex items-center space-x-4">
                {/* Mobile Profile/Login Button */}
                {isLoggedIn ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="cursor-pointer">
                        <User className="h-5 w-5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <div className="px-3 py-2">
                        <p className="text-sm font-medium">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleProfileAction('profile')} className="cursor-pointer">
                        <Settings className="h-4 w-4 mr-2" />
                        Profile Settings
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleProfileAction('orders')} className="cursor-pointer">
                        <Package className="h-4 w-4 mr-2" />
                        My Orders
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleProfileAction('wishlist')} className="cursor-pointer">
                        <Heart className="h-4 w-4 mr-2" />
                        Wishlist
                      </DropdownMenuItem>
                      {isAdmin && (
                        <>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem onClick={() => handleProfileAction('admin')} className="cursor-pointer">
                            <Settings className="h-4 w-4 mr-2" />
                            Admin Dashboard
                          </DropdownMenuItem>
                        </>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => handleProfileAction('logout')} className="cursor-pointer text-destructive">
                        <LogOut className="h-4 w-4 mr-2" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={() => setShowLoginModal(true)}
                    className="cursor-pointer"
                  >
                    <User className="h-5 w-5" />
                  </Button>
                )}
                
                {/* Mobile Cart Button */}
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative cursor-pointer"
                  onClick={handleCartClick}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {cartItems.length > 0 && (
                    <Badge 
                      variant="default" 
                      className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-accent text-primary"
                    >
                      {cartItems.length}
                    </Badge>
                  )}
                </Button>
              </div>
              
              {/* Mobile Login Toggle */}
              <div className="flex items-center space-x-2">
                <Label htmlFor="mobile-login-toggle" className="text-sm text-muted-foreground">
                  {isLoggedIn ? 'On' : 'Off'}
                </Label>
                <Switch
                  id="mobile-login-toggle"
                  checked={isLoggedIn}
                  onCheckedChange={toggleLogin}
                  className="cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}