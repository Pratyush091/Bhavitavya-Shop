import { useState } from "react";
import { Users, Palette, Award, TrendingUp, Mail, Instagram, Heart } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";
import { useApp } from "../contexts/AppContext";

export function CommunityPage() {
  const { isLoggedIn, setShowLoginModal, user } = useApp();
  const [joinForm, setJoinForm] = useState({
    name: "",
    email: "",
    specialty: "",
    portfolio: "",
  });

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    toast.success("Application submitted! We'll review your portfolio and get back to you soon.");
    setJoinForm({ name: "", email: "", specialty: "", portfolio: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setJoinForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1590099453132-312adcca5d77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3QlMjBjb21tdW5pdHklMjBjcmVhdGl2ZSUyMHNwYWNlfGVufDF8fHx8MTc2MDA4ODE5OHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Artist Community"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl text-primary-foreground mb-6">
            Join Our Artist Community
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Connect with fellow spiritual artists, showcase your work, and be part of India's premier 
            mythological art collective. Together, we preserve and innovate sacred art traditions.
          </p>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-primary mb-4">Why Join Bhavitavya Kala?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Empowering spiritual artists with opportunities, exposure, and a supportive community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-spiritual-hover transition-shadow duration-300">
                <div className="w-14 h-14 rounded-full bg-gradient-spiritual text-primary-foreground flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artists Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-primary mb-4">Featured Artists</h2>
            <p className="text-muted-foreground">
              Meet the talented artists shaping the future of spiritual art
            </p>
          </div>

          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="all">All Artists</TabsTrigger>
              <TabsTrigger value="featured">Top Rated</TabsTrigger>
              <TabsTrigger value="new">New Members</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-12">
              <ArtistGrid artists={allArtists} />
            </TabsContent>
            
            <TabsContent value="featured" className="space-y-12">
              <ArtistGrid artists={allArtists.filter(a => a.featured)} />
            </TabsContent>
            
            <TabsContent value="new" className="space-y-12">
              <ArtistGrid artists={allArtists.slice(0, 3)} />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Join Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          {!user?.isArtist && isLoggedIn && (
            <div className="text-center mb-8">
              <Button
                size="lg"
                className="bg-gradient-spiritual text-primary-foreground"
                onClick={() => toast.success('Artist request submitted! We will review your application.')}
              >
                <Mail className="w-5 h-5 mr-2" />
                Send Request to Become Artist
              </Button>
            </div>
          )}
          
          <Card className="p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-4xl text-primary mb-4">Become a Bhavitavya Artist</h2>
              <p className="text-muted-foreground">
                Share your spiritual art with thousands of art lovers and collectors
              </p>
            </div>

            <form onSubmit={handleJoinSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Artist Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={joinForm.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={joinForm.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="specialty">Art Specialty *</Label>
                <Input
                  id="specialty"
                  name="specialty"
                  value={joinForm.specialty}
                  onChange={handleInputChange}
                  placeholder="e.g., Madhubani, Tanjore, Contemporary Mythological"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="portfolio">Portfolio Link *</Label>
                <Input
                  id="portfolio"
                  name="portfolio"
                  type="url"
                  value={joinForm.portfolio}
                  onChange={handleInputChange}
                  placeholder="https://your-portfolio.com or Instagram profile"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Share your Instagram, website, or online portfolio
                </p>
              </div>

              <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                <Mail className="w-4 h-4 mr-2" />
                Submit Application
              </Button>

              {!isLoggedIn && (
                <p className="text-sm text-center text-muted-foreground">
                  Please log in to submit your application
                </p>
              )}
            </form>
          </Card>
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-20 px-4 bg-gradient-spiritual text-primary-foreground">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl mb-2">{stat.value}</div>
                <div className="text-sm md:text-base text-primary-foreground/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ArtistGrid({ artists }: { artists: typeof allArtists }) {
  const { setSelectedArtist, setCurrentPage } = useApp();

  const handleViewProfile = (artist: any) => {
    setSelectedArtist({
      ...artist,
      profileImage: artist.profileImage || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop",
      portfolio: []
    });
    setCurrentPage('artist-profile');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {artists.map((artist, index) => (
        <Card key={index} className="overflow-hidden hover:shadow-spiritual-hover transition-all duration-300">
          <div className="aspect-[4/3] relative overflow-hidden bg-muted">
            <ImageWithFallback
              src={artist.coverImage}
              alt={artist.name}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
            {artist.featured && (
              <Badge className="absolute top-4 right-4 bg-accent text-primary">
                <Award className="w-3 h-3 mr-1" />
                Featured
              </Badge>
            )}
          </div>
          <div className="p-6">
            <h3 className="text-xl mb-1">{artist.name}</h3>
            <p className="text-sm text-muted-foreground mb-3">{artist.specialty}</p>
            <p className="text-sm mb-4 line-clamp-2">{artist.bio}</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Palette className="w-4 h-4" />
                  {artist.artworks} works
                </span>
                <span className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  {artist.followers}
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => handleViewProfile(artist)}
              >
                View Profile
              </Button>
              <Button variant="ghost" size="sm">
                <Instagram className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

const benefits = [
  {
    icon: TrendingUp,
    title: "Wider Reach",
    description: "Showcase your art to thousands of collectors and art enthusiasts across India"
  },
  {
    icon: Users,
    title: "Networking",
    description: "Connect with fellow artists, collaborate, and grow together in a supportive community"
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Get featured in exhibitions, events, and our curated collections"
  },
  {
    icon: Palette,
    title: "Resources",
    description: "Access art supplies, workshops, and professional development opportunities"
  }
];

const allArtists = [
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
    profileImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop"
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
    profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop"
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
    profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&auto=format&fit=crop"
  },
  {
    id: "artist-4",
    name: "Rohan Das",
    email: "rohan@bhavitavyakala.com",
    specialty: "Warli Art",
    bio: "Preserving Maharashtra's tribal Warli tradition with spiritual narratives.",
    artworks: 31,
    followers: "1.2k",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&auto=format&fit=crop",
    profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop"
  },
  {
    id: "artist-5",
    name: "Anjali Reddy",
    email: "anjali@bhavitavyakala.com",
    specialty: "Miniature Paintings",
    bio: "Creating intricate Rajasthani miniatures depicting divine stories.",
    artworks: 24,
    followers: "980",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&auto=format&fit=crop",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop"
  },
  {
    id: "artist-6",
    name: "Vikram Singh",
    email: "vikram@bhavitavyakala.com",
    specialty: "Pichwai Art",
    bio: "Devotional art celebrating Lord Krishna in traditional Nathdwara style.",
    artworks: 19,
    followers: "750",
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop",
    profileImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop"
  }
];

const stats = [
  { value: "500+", label: "Active Artists" },
  { value: "5000+", label: "Artworks Created" },
  { value: "50k+", label: "Community Members" },
  { value: "200+", label: "Exhibitions Hosted" }
];
