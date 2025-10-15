import { useState } from "react";
import { Calendar, MapPin, Clock, Users, Mail, Phone, ExternalLink, Plus } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { toast } from "sonner";
import { useApp } from "../contexts/AppContext";

export function ExhibitionPage() {
  const { isLoggedIn, setShowLoginModal, exhibitions, registerForExhibition } = useApp();
  const [organizeForm, setOrganizeForm] = useState({
    name: "",
    email: "",
    phone: "",
    eventName: "",
    venue: "",
    description: "",
  });

  const handleOrganizeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    toast.success("Event proposal submitted! Our team will contact you within 48 hours.");
    setOrganizeForm({
      name: "",
      email: "",
      phone: "",
      eventName: "",
      venue: "",
      description: "",
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setOrganizeForm(prev => ({ ...prev, [name]: value }));
  };

  const handleRegisterEvent = (exhibitionId: string) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    registerForExhibition(exhibitionId);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758186130795-48b58cbc44c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnQlMjBnYWxsZXJ5JTIwZXhoaWJpdGlvbiUyMGV2ZW50fGVufDF8fHx8MTc2MDA4ODE5OHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Art Exhibitions"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-secondary/70 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl text-primary-foreground mb-6">
            Exhibitions & Art Events
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Experience the divine beauty of spiritual art through immersive exhibitions, workshops, 
            and cultural events celebrating India's rich artistic heritage.
          </p>
        </div>
      </section>

      {/* Events Tabs */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full max-w-lg mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="upcoming">Upcoming Events</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
              <TabsTrigger value="organize">Organize Event</TabsTrigger>
            </TabsList>
            
            {/* Upcoming Events */}
            <TabsContent value="upcoming" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl text-primary mb-4">Upcoming Exhibitions</h2>
                <p className="text-muted-foreground">
                  Join us for exclusive art exhibitions and cultural events
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {exhibitions.map((event) => (
                  <Card key={event.id} className="overflow-hidden hover:shadow-spiritual-hover transition-shadow duration-300">
                    <div className="aspect-[16/9] relative overflow-hidden bg-muted">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                      {event.featured && (
                        <Badge className="absolute top-4 right-4 bg-accent text-primary">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-2xl mb-3">{event.title}</h3>
                      <p className="text-muted-foreground mb-4">{event.description}</p>
                      
                      <div className="space-y-2 mb-6">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-accent" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-accent" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-accent" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users className="w-4 h-4 text-accent" />
                          <span>{event.attendees} registered</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button 
                          className={`flex-1 ${event.registered ? 'bg-green-600 hover:bg-green-700' : 'bg-primary hover:bg-primary/90'}`}
                          onClick={() => handleRegisterEvent(event.id)}
                        >
                          {event.registered ? (
                            <>
                              <span className="mr-2">✓</span>
                              Registered
                            </>
                          ) : (
                            'Register Now'
                          )}
                        </Button>
                        <Button variant="outline">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            {/* Past Events */}
            <TabsContent value="past" className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-4xl text-primary mb-4">Past Exhibitions</h2>
                <p className="text-muted-foreground">
                  Relive the memorable moments from our previous exhibitions
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {pastEvents.map((event, index) => (
                  <Card key={index} className="overflow-hidden hover:shadow-spiritual-hover transition-shadow duration-300">
                    <div className="aspect-[4/3] relative overflow-hidden bg-muted">
                      <ImageWithFallback
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl mb-2">{event.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Calendar className="w-4 h-4" />
                        <span>{event.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                        {event.description}
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        View Gallery
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            {/* Organize Event */}
            <TabsContent value="organize" className="space-y-8">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h2 className="text-4xl text-primary mb-4">Organize an Exhibition</h2>
                  <p className="text-muted-foreground">
                    Partner with Bhavitavya Kala to host your art exhibition or cultural event
                  </p>
                </div>

                {/* Benefits */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                  {organizerBenefits.map((benefit, index) => (
                    <Card key={index} className="p-6 text-center">
                      <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <benefit.icon className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-lg mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground">{benefit.description}</p>
                    </Card>
                  ))}
                </div>

                {/* Form */}
                <Card className="p-8 md:p-12">
                  <form onSubmit={handleOrganizeSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Your Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={organizeForm.name}
                          onChange={handleInputChange}
                          placeholder="Full name"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={organizeForm.email}
                          onChange={handleInputChange}
                          placeholder="your@email.com"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={organizeForm.phone}
                          onChange={handleInputChange}
                          placeholder="+91 XXXXX XXXXX"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="eventName">Event Name *</Label>
                        <Input
                          id="eventName"
                          name="eventName"
                          value={organizeForm.eventName}
                          onChange={handleInputChange}
                          placeholder="Exhibition title"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="venue">Preferred Venue/Location *</Label>
                      <Input
                        id="venue"
                        name="venue"
                        value={organizeForm.venue}
                        onChange={handleInputChange}
                        placeholder="City or specific venue"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Event Description *</Label>
                      <Textarea
                        id="description"
                        name="description"
                        value={organizeForm.description}
                        onChange={handleInputChange}
                        placeholder="Describe your exhibition concept, expected audience, duration, and any special requirements..."
                        rows={6}
                        required
                      />
                    </div>

                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      <Plus className="w-4 h-4 mr-2" />
                      Submit Event Proposal
                    </Button>

                    {!isLoggedIn && (
                      <p className="text-sm text-center text-muted-foreground">
                        Please log in to submit your event proposal
                      </p>
                    )}
                  </form>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-4 bg-gradient-spiritual text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6">Stay Updated on Upcoming Events</h2>
          <p className="text-xl text-primary-foreground/90 mb-8">
            Subscribe to our newsletter and never miss an exhibition or art event
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60"
            />
            <Button className="bg-accent text-primary hover:bg-accent/90 whitespace-nowrap">
              <Mail className="w-4 h-4 mr-2" />
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

const upcomingEvents = [
  {
    title: "Divine Visions: A Contemporary Mythological Exhibition",
    description: "Experience the fusion of traditional mythology with modern artistic expression. Featuring works by 25 renowned artists exploring divine narratives.",
    date: "March 15-25, 2025",
    time: "10:00 AM - 8:00 PM",
    location: "National Gallery of Modern Art, New Delhi",
    attendees: "240+",
    image: "https://images.unsplash.com/photo-1577083552792-a0d461cb1dd6?w=800&auto=format&fit=crop",
    featured: true
  },
  {
    title: "Sacred Canvas: Traditional Art Workshop",
    description: "Three-day intensive workshop on Madhubani and Warli painting techniques with master artists. All materials provided.",
    date: "April 5-7, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "Bhavitavya Kala Art Studio, Mumbai",
    attendees: "45+",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&auto=format&fit=crop",
    featured: true
  },
  {
    title: "Ramayana Reimagined: Digital Art Showcase",
    description: "Modern interpretations of the epic Ramayana through digital and mixed media artworks.",
    date: "April 20-30, 2025",
    time: "11:00 AM - 7:00 PM",
    location: "India Habitat Centre, New Delhi",
    attendees: "180+",
    image: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&auto=format&fit=crop",
    featured: false
  },
  {
    title: "Goddess Durga Art Festival",
    description: "Celebrating the divine feminine through art, music, and cultural performances.",
    date: "May 10-12, 2025",
    time: "10:00 AM - 9:00 PM",
    location: "Birla Auditorium, Kolkata",
    attendees: "320+",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&auto=format&fit=crop",
    featured: false
  }
];

const pastEvents = [
  {
    title: "Krishna Leela Exhibition 2024",
    date: "December 2024",
    description: "A mesmerizing showcase of Lord Krishna's divine play through 100+ artworks.",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&auto=format&fit=crop"
  },
  {
    title: "Ganesh Festival Art Fair",
    date: "September 2024",
    description: "Community art celebration during Ganesh Chaturthi with live demonstrations.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=800&auto=format&fit=crop"
  },
  {
    title: "Tanjore Art Workshop Series",
    date: "August 2024",
    description: "Master the ancient art of Tanjore painting with gold embellishments.",
    image: "https://images.unsplash.com/photo-1577083288073-40892c0860bf?w=800&auto=format&fit=crop"
  },
  {
    title: "Shiva Tattva: Art & Meditation",
    date: "July 2024",
    description: "An immersive experience combining art appreciation with meditation sessions.",
    image: "https://images.unsplash.com/photo-1579541814924-49fef17c5be5?w=800&auto=format&fit=crop"
  },
  {
    title: "Pichwai Art Exhibition",
    date: "June 2024",
    description: "Showcasing the intricate devotional art from Nathdwara tradition.",
    image: "https://images.unsplash.com/photo-1577083165140-2e0ec91e4d13?w=800&auto=format&fit=crop"
  },
  {
    title: "Women in Spiritual Art",
    date: "May 2024",
    description: "Celebrating female artists' contributions to mythological art.",
    image: "https://images.unsplash.com/photo-1577083639266-d8f8b9c4a520?w=800&auto=format&fit=crop"
  }
];

const organizerBenefits = [
  {
    icon: Users,
    title: "Large Audience",
    description: "Access to our 50k+ community of art lovers and collectors"
  },
  {
    icon: Mail,
    title: "Marketing Support",
    description: "Full promotional support through our channels and partners"
  },
  {
    icon: Phone,
    title: "Event Management",
    description: "Professional assistance with logistics and event coordination"
  }
];
