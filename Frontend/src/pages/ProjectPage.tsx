import { useState } from "react";
import { Upload, Phone, Send, Briefcase } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useApp } from "../contexts/AppContext";
import { toast } from "sonner";

export function ProjectPage() {
  const { createProject, user, isLoggedIn, setShowLoginModal, setCurrentPage } = useApp();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    description: "",
    budget: "",
    deadline: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      toast.success("Reference image uploaded!");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    
    // Create project
    createProject({
      title: formData.projectType,
      description: formData.description,
      budget: formData.budget,
      deadline: formData.deadline,
      clientName: user?.name || formData.name,
      clientEmail: user?.email || formData.email,
      status: 'pending'
    });
    
    toast.success("Project request submitted! Artists can now apply to your project.");
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      projectType: "",
      description: "",
      budget: "",
      deadline: "",
    });
    setSelectedFile(null);
  };

  const handleRequestCall = () => {
    toast.success("Call request submitted! Our artist will contact you within 24 hours.");
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1759177715489-74112089de1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMGx1eHVyeSUyMGFydHxlbnwxfHx8fDE3NjAwODgxOTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Custom Art Projects"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-secondary/60"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl text-primary-foreground mb-6">
            Custom Art & Interior Projects
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Transform your space with bespoke spiritual art. From personal portraits to large-scale installations, 
            we bring your vision to life with divine elegance.
          </p>
          <div className="flex gap-4 justify-center">
            <Button 
              size="lg"
              variant="outline"
              className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => setCurrentPage('projects-list')}
            >
              <Briefcase className="w-5 h-5 mr-2" />
              Browse All Projects
            </Button>
          </div>
        </div>
      </section>

      {/* Project Types Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-primary mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We specialize in creating custom spiritual and mythological artworks for homes, offices, and sacred spaces
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectTypes.map((type, index) => (
              <Card key={index} className="p-6 hover:shadow-spiritual-hover transition-shadow duration-300">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                  <type.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl mb-3">{type.title}</h3>
                <p className="text-muted-foreground mb-4">{type.description}</p>
                <ul className="space-y-2">
                  {type.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start">
                      <span className="text-accent mr-2">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Request Form Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-primary mb-4">Start Your Custom Project</h2>
            <p className="text-muted-foreground">
              Share your vision with us and our artists will create something truly divine
            </p>
          </div>

          <Card className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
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
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="projectType">Project Type *</Label>
                  <Input
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    placeholder="e.g., Portrait, Interior Mural"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Project Description *</Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Describe your vision, preferred deities, themes, colors, and any specific requirements..."
                  rows={6}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="budget">Estimated Budget *</Label>
                  <Input
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    placeholder="e.g., ₹50,000 - ₹100,000"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deadline">Expected Deadline *</Label>
                  <Input
                    id="deadline"
                    name="deadline"
                    value={formData.deadline}
                    onChange={handleInputChange}
                    placeholder="e.g., 2-3 months"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reference">Upload Reference Image</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="reference"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="cursor-pointer"
                  />
                  {selectedFile && (
                    <span className="text-sm text-accent flex items-center gap-2">
                      <Upload className="w-4 h-4" />
                      {selectedFile.name}
                    </span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Upload any reference images or inspiration for your project
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
                  <Send className="w-4 h-4 mr-2" />
                  Submit Project Request
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  className="flex-1 border-accent text-accent hover:bg-accent/10"
                  onClick={handleRequestCall}
                >
                  <Phone className="w-4 h-4 mr-2" />
                  Request Artist Call
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-primary mb-4">Our Process</h2>
            <p className="text-muted-foreground">From concept to creation in four simple steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-spiritual text-primary-foreground flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">{index + 1}</span>
                </div>
                <h3 className="text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const projectTypes = [
  {
    title: "Custom Portraits",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    description: "Personalized portraits of deities, spiritual figures, or family members in traditional art style.",
    features: [
      "Traditional painting techniques",
      "Custom size options",
      "Family heirloom quality",
      "Spiritual consultation included"
    ]
  },
  {
    title: "Interior Murals",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    description: "Large-scale wall art for homes, offices, temples, and meditation spaces.",
    features: [
      "Site visit and consultation",
      "Custom themes and colors",
      "Weather-resistant materials",
      "Installation support"
    ]
  },
  {
    title: "Corporate Art",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
    description: "Elegant artworks for corporate spaces that reflect sophistication and cultural values.",
    features: [
      "Brand color integration",
      "Multiple piece collections",
      "Volume discounts",
      "Professional framing"
    ]
  },
  {
    title: "Sacred Installations",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
    description: "Temple art, prayer room designs, and spiritual space transformations.",
    features: [
      "Vastu-compliant designs",
      "Sacred geometry patterns",
      "Energized artwork",
      "Pooja room planning"
    ]
  },
  {
    title: "Gift Commissions",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="20 12 20 22 4 22 4 12" />
        <rect x="2" y="7" width="20" height="5" />
        <line x1="12" y1="22" x2="12" y2="7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    ),
    description: "Unique personalized gifts for weddings, anniversaries, and special occasions.",
    features: [
      "Gift-ready packaging",
      "Personalized messages",
      "Express delivery available",
      "Blessing certificate included"
    ]
  },
  {
    title: "Art Restoration",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    ),
    description: "Professional restoration and preservation of antique paintings and family heirlooms.",
    features: [
      "Expert damage assessment",
      "Traditional restoration methods",
      "Color matching expertise",
      "Preservation consultation"
    ]
  }
];

const processSteps = [
  {
    title: "Consultation",
    description: "Share your vision and requirements with our team"
  },
  {
    title: "Design Proposal",
    description: "Receive custom sketches and concept artwork"
  },
  {
    title: "Creation",
    description: "Our artists bring your vision to life"
  },
  {
    title: "Delivery",
    description: "Professional installation and handover"
  }
];
