import { Heart, MessageCircle, Share2, MapPin, Mail, Instagram, Globe } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useApp } from "../contexts/AppContext";
import { toast } from "sonner";
import { artworks as allArtworks } from "../data/artworks";

export function ArtistProfilePage() {
  const { selectedArtist, followArtist, isLoggedIn, setShowLoginModal, setCurrentPage, setSelectedArtwork } = useApp();

  if (!selectedArtist) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center">
        <h1 className="text-4xl text-primary mb-4">Artist Not Found</h1>
        <p className="text-muted-foreground mb-6">The artist profile you're looking for doesn't exist.</p>
        <Button onClick={() => setCurrentPage('community')}>
          Back to Community
        </Button>
      </div>
    );
  }

  // Filter artworks for this artist (mock - in real app would be from artist.portfolio)
  const artistArtworks = allArtworks.slice(0, 6);

  const handleFollow = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    followArtist(selectedArtist.id);
  };

  const handleMessage = () => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    toast.success('Message feature coming soon!');
  };

  const handleShare = () => {
    toast.success('Profile link copied to clipboard!');
  };

  const handleArtworkClick = (artwork: any) => {
    setSelectedArtwork(artwork);
    setCurrentPage('product-details');
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Cover Image */}
      <div className="relative h-[400px] bg-muted">
        <ImageWithFallback
          src={selectedArtist.coverImage}
          alt={`${selectedArtist.name} cover`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
      </div>

      {/* Profile Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
          {/* Profile Image */}
          <div className="w-40 h-40 rounded-full border-4 border-background overflow-hidden bg-muted flex-shrink-0">
            <ImageWithFallback
              src={selectedArtist.profileImage}
              alt={selectedArtist.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Profile Info */}
          <div className="flex-1">
            <div className="bg-card/95 backdrop-blur-sm rounded-xl p-6 shadow-spiritual">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <h1 className="text-4xl text-primary mb-2">{selectedArtist.name}</h1>
                  <p className="text-lg text-muted-foreground mb-3">{selectedArtist.specialty}</p>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {selectedArtist.followers} followers
                    </span>
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {selectedArtist.artworks} artworks
                    </span>
                  </div>

                  {selectedArtist.featured && (
                    <Badge className="bg-accent text-primary">Featured Artist</Badge>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    onClick={handleFollow}
                    variant={selectedArtist.following ? "outline" : "default"}
                    className={selectedArtist.following ? "" : "bg-primary"}
                  >
                    <Heart className={`w-4 h-4 mr-2 ${selectedArtist.following ? 'fill-current' : ''}`} />
                    {selectedArtist.following ? 'Following' : 'Follow'}
                  </Button>
                  <Button onClick={handleMessage} variant="outline">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button onClick={handleShare} variant="ghost" size="icon">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Tabs defaultValue="artworks" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
            <TabsTrigger value="artworks">Artworks</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          {/* Artworks Tab */}
          <TabsContent value="artworks" className="space-y-8">
            <div>
              <h2 className="text-3xl text-primary mb-6">Portfolio</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {artistArtworks.map((artwork) => (
                  <Card
                    key={artwork.id}
                    className="overflow-hidden hover:shadow-spiritual-hover transition-all duration-300 cursor-pointer"
                    onClick={() => handleArtworkClick(artwork)}
                  >
                    <div className="aspect-[3/4] relative overflow-hidden bg-muted">
                      <ImageWithFallback
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg mb-1">{artwork.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{artwork.medium}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-accent">₹{artwork.price.toLocaleString()}</span>
                        <Badge variant="outline">{artwork.category}</Badge>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about" className="space-y-8">
            <Card className="p-8">
              <h2 className="text-3xl text-primary mb-6">About the Artist</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl mb-3">Biography</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedArtist.bio}
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    With a deep passion for preserving and innovating traditional Indian art forms, 
                    {selectedArtist.name} has dedicated their career to creating meaningful spiritual artworks 
                    that resonate with modern audiences while honoring ancient traditions. Their unique style 
                    blends classical techniques with contemporary aesthetics, resulting in pieces that are 
                    both timeless and relevant.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl mb-3">Artistic Journey</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Starting their artistic journey over a decade ago, they have exhibited work in prestigious 
                    galleries across India and participated in numerous art festivals and cultural events. 
                    Their commitment to excellence and spiritual depth has earned them recognition in the 
                    contemporary Indian art scene.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl mb-3">Achievements & Recognition</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Featured in National Gallery of Modern Art, New Delhi</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Winner of Contemporary Indian Art Award 2023</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Published in Art India Magazine</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">•</span>
                      <span>Participated in 50+ group and solo exhibitions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Contact Tab */}
          <TabsContent value="contact" className="space-y-8">
            <Card className="p-8">
              <h2 className="text-3xl text-primary mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <Mail className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p>{selectedArtist.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p>Mumbai, Maharashtra, India</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-3">Connect on Social Media</p>
                      <div className="flex gap-3">
                        <Button variant="outline" size="icon">
                          <Instagram className="w-5 h-5" />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Globe className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border">
                  <h3 className="text-xl mb-4">Send a Message</h3>
                  <div className="space-y-4">
                    <Button onClick={handleMessage} className="w-full md:w-auto bg-primary">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Start Conversation
                    </Button>
                    <p className="text-sm text-muted-foreground">
                      Interested in commissioning a custom artwork or collaborating? 
                      Send a message to discuss your vision.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
