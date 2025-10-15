import { useState } from "react";
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  UsersRound, 
  Calendar, 
  Palette,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Plus,
  Edit,
  Trash2,
  Search,
  X
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Switch } from "../components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useApp, type Artwork } from "../contexts/AppContext";
import { artworks as initialArtworks } from "../data/artworks";
import { toast } from "sonner";

type AdminSection = 'overview' | 'users' | 'clients' | 'projects' | 'community' | 'exhibitions' | 'art-management';

export function AdminDashboardPage() {
  const { orders, artists, projects, exhibitions, isAdmin } = useApp();
  const [activeSection, setActiveSection] = useState<AdminSection>('overview');
  const [artworks, setArtworks] = useState<Artwork[]>(initialArtworks);
  const [isAddArtModalOpen, setIsAddArtModalOpen] = useState(false);
  const [editingArtwork, setEditingArtwork] = useState<Artwork | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Redirect if not admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-4 text-center">
        <h1 className="text-4xl text-primary mb-4">Access Denied</h1>
        <p className="text-muted-foreground">You need admin privileges to access this page.</p>
      </div>
    );
  }

  const sidebarItems = [
    { id: 'overview' as AdminSection, label: 'Overview', icon: LayoutDashboard },
    { id: 'users' as AdminSection, label: 'Users', icon: Users },
    { id: 'clients' as AdminSection, label: 'Clients', icon: Briefcase },
    { id: 'projects' as AdminSection, label: 'Projects', icon: Briefcase },
    { id: 'community' as AdminSection, label: 'Community', icon: UsersRound },
    { id: 'exhibitions' as AdminSection, label: 'Exhibitions', icon: Calendar },
    { id: 'art-management' as AdminSection, label: 'Art Management', icon: Palette },
  ];

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = orders.length;
  const totalArtworks = artworks.length;
  const totalExhibitions = exhibitions.length;

  const stats = [
    { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: DollarSign, color: 'text-green-600' },
    { label: 'Total Orders', value: totalOrders.toString(), icon: ShoppingBag, color: 'text-blue-600' },
    { label: 'Total Artworks', value: totalArtworks.toString(), icon: Palette, color: 'text-purple-600' },
    { label: 'Active Exhibitions', value: totalExhibitions.toString(), icon: Calendar, color: 'text-orange-600' },
    { label: 'Total Artists', value: artists.length.toString(), icon: UsersRound, color: 'text-pink-600' },
    { label: 'Active Projects', value: projects.filter(p => p.status !== 'completed').length.toString(), icon: TrendingUp, color: 'text-indigo-600' },
  ];

  const filteredArtworks = artworks.filter(art =>
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-16 bg-muted/30">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 min-h-screen bg-card border-r border-border sticky top-16">
          <div className="p-6">
            <h2 className="text-xl mb-6 text-primary">Admin Dashboard</h2>
            <nav className="space-y-2">
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {activeSection === 'overview' && <OverviewSection stats={stats} orders={orders} />}
          {activeSection === 'users' && <UsersSection />}
          {activeSection === 'clients' && <ClientsSection />}
          {activeSection === 'projects' && <ProjectsSection projects={projects} />}
          {activeSection === 'community' && <CommunitySection artists={artists} />}
          {activeSection === 'exhibitions' && <ExhibitionsSection exhibitions={exhibitions} />}
          {activeSection === 'art-management' && (
            <ArtManagementSection
              artworks={filteredArtworks}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              setIsAddArtModalOpen={setIsAddArtModalOpen}
              setEditingArtwork={setEditingArtwork}
              setArtworks={setArtworks}
            />
          )}
        </main>
      </div>

      {/* Add/Edit Artwork Modal */}
      <ArtworkModal
        isOpen={isAddArtModalOpen || !!editingArtwork}
        onClose={() => {
          setIsAddArtModalOpen(false);
          setEditingArtwork(null);
        }}
        artwork={editingArtwork}
        onSave={(artwork) => {
          if (editingArtwork) {
            setArtworks(prev => prev.map(a => a.id === artwork.id ? artwork : a));
            toast.success('Artwork updated successfully');
          } else {
            setArtworks(prev => [...prev, { ...artwork, id: `art-${Date.now()}` }]);
            toast.success('Artwork added successfully');
          }
          setIsAddArtModalOpen(false);
          setEditingArtwork(null);
        }}
      />
    </div>
  );
}

// Overview Section
function OverviewSection({ stats, orders }: { stats: any[]; orders: any[] }) {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl text-primary mb-2">Dashboard Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's what's happening with your art platform.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl">{stat.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-full bg-muted flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card className="p-6">
        <h2 className="text-2xl text-primary mb-4">Recent Orders</h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.slice(0, 5).map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>{new Date(order.date).toLocaleDateString()}</TableCell>
                <TableCell>₹{order.total.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant={order.status === 'delivered' ? 'default' : 'secondary'}>
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

// Users Section
function UsersSection() {
  const mockUsers = [
    { id: 1, name: 'Demo User', email: 'demo@bhavitavyakala.com', role: 'Customer', joinedAt: '2024-01-15' },
    { id: 2, name: 'Art Enthusiast', email: 'art@example.com', role: 'Customer', joinedAt: '2024-02-20' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-4xl text-primary">Users Management</h1>
      <Card className="p-6">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockUsers.map((user) => (
              <TableRow key={user.id}>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell><Badge>{user.role}</Badge></TableCell>
                <TableCell>{new Date(user.joinedAt).toLocaleDateString()}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="sm">View</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

// Clients Section
function ClientsSection() {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl text-primary">Clients Management</h1>
      <Card className="p-6">
        <p className="text-muted-foreground">Client management features coming soon...</p>
      </Card>
    </div>
  );
}

// Projects Section
function ProjectsSection({ projects }: { projects: any[] }) {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl text-primary">Projects Management</h1>
      <div className="grid grid-cols-1 gap-4">
        {projects.map((project) => (
          <Card key={project.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                <div className="flex gap-4 text-sm text-muted-foreground">
                  <span>Budget: {project.budget}</span>
                  <span>Deadline: {project.deadline}</span>
                </div>
              </div>
              <Badge>{project.status}</Badge>
            </div>
            <p className="text-sm">Applications: {project.applications.length}</p>
          </Card>
        ))}
        {projects.length === 0 && (
          <Card className="p-6">
            <p className="text-muted-foreground text-center">No projects yet</p>
          </Card>
        )}
      </div>
    </div>
  );
}

// Community Section
function CommunitySection({ artists }: { artists: any[] }) {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl text-primary">Community Management</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {artists.map((artist) => (
          <Card key={artist.id} className="overflow-hidden">
            <div className="aspect-[16/9] relative bg-muted">
              <ImageWithFallback
                src={artist.coverImage}
                alt={artist.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-lg mb-1">{artist.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{artist.specialty}</p>
              <div className="flex gap-2 text-sm text-muted-foreground">
                <span>{artist.artworks} works</span>
                <span>•</span>
                <span>{artist.followers} followers</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Exhibitions Section
function ExhibitionsSection({ exhibitions }: { exhibitions: any[] }) {
  return (
    <div className="space-y-6">
      <h1 className="text-4xl text-primary">Exhibitions Management</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {exhibitions.map((exhibition) => (
          <Card key={exhibition.id} className="overflow-hidden">
            <div className="aspect-[16/9] relative bg-muted">
              <ImageWithFallback
                src={exhibition.image}
                alt={exhibition.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl mb-2">{exhibition.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{exhibition.description}</p>
              <div className="space-y-2 text-sm">
                <p><strong>Date:</strong> {exhibition.date}</p>
                <p><strong>Location:</strong> {exhibition.location}</p>
                <p><strong>Registrations:</strong> {exhibition.attendees}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// Art Management Section
function ArtManagementSection({
  artworks,
  searchQuery,
  setSearchQuery,
  setIsAddArtModalOpen,
  setEditingArtwork,
  setArtworks
}: any) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl text-primary">Art Management</h1>
        <Button onClick={() => setIsAddArtModalOpen(true)} className="bg-primary">
          <Plus className="w-4 h-4 mr-2" />
          Add Artwork
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search artworks by title or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Artworks Table */}
      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Image</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {artworks.map((artwork: Artwork) => (
              <TableRow key={artwork.id}>
                <TableCell>
                  <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted">
                    <ImageWithFallback
                      src={artwork.image}
                      alt={artwork.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </TableCell>
                <TableCell className="max-w-[200px] truncate">{artwork.title}</TableCell>
                <TableCell><Badge variant="outline">{artwork.category}</Badge></TableCell>
                <TableCell>₹{artwork.price.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge variant="default">Active</Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setEditingArtwork(artwork)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setArtworks((prev: Artwork[]) => prev.filter(a => a.id !== artwork.id));
                        toast.success('Artwork deleted');
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

// Artwork Modal Component
function ArtworkModal({ isOpen, onClose, artwork, onSave }: any) {
  const [formData, setFormData] = useState<Partial<Artwork>>(
    artwork || {
      title: '',
      description: '',
      price: 0,
      category: 'Deity',
      medium: 'Acrylic on Canvas',
      size: '24" x 36"',
      image: '',
      story: '',
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{artwork ? 'Edit Artwork' : 'Add New Artwork'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category">Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Deity">Deity</SelectItem>
                  <SelectItem value="Portrait">Portrait</SelectItem>
                  <SelectItem value="Original Painting">Original Painting</SelectItem>
                  <SelectItem value="Print">Print</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price (₹) *</Label>
              <Input
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="medium">Medium</Label>
              <Input
                id="medium"
                value={formData.medium}
                onChange={(e) => setFormData({ ...formData, medium: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="size">Size</Label>
              <Input
                id="size"
                value={formData.size}
                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Image URL *</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="https://..."
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="story">Story/Background</Label>
            <Textarea
              id="story"
              value={formData.story}
              onChange={(e) => setFormData({ ...formData, story: e.target.value })}
              rows={4}
            />
          </div>

          <div className="flex items-center gap-2">
            <Switch id="availability" defaultChecked />
            <Label htmlFor="availability">Available for sale</Label>
          </div>

          <div className="flex gap-3 pt-4">
            <Button type="submit" className="flex-1 bg-primary">
              {artwork ? 'Update Artwork' : 'Add Artwork'}
            </Button>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
