import { useState } from "react";
import { Briefcase, Calendar, DollarSign, Send, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { useApp, type Project } from "../contexts/AppContext";
import { toast } from "sonner";

export function ProjectsListPage() {
  const { projects, user, isLoggedIn, setShowLoginModal, applyToProject } = useApp();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [applicationMessage, setApplicationMessage] = useState("");

  const handleApply = () => {
    if (!selectedProject) return;
    applyToProject(selectedProject.id, applicationMessage);
    setSelectedProject(null);
    setApplicationMessage("");
  };

  const pendingProjects = projects.filter(p => p.status === 'pending');
  const inProgressProjects = projects.filter(p => p.status === 'in-progress');
  const completedProjects = projects.filter(p => p.status === 'completed');

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="bg-gradient-spiritual text-primary-foreground py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl mb-6">Browse Art Projects</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Discover commission opportunities and collaborate with clients on meaningful spiritual art projects
          </p>
        </div>
      </section>

      {/* Projects Tabs */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-12">
              <TabsTrigger value="all">All Projects</TabsTrigger>
              <TabsTrigger value="pending">Pending ({pendingProjects.length})</TabsTrigger>
              <TabsTrigger value="in-progress">In Progress ({inProgressProjects.length})</TabsTrigger>
              <TabsTrigger value="completed">Completed ({completedProjects.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="all">
              <ProjectGrid projects={projects} setSelectedProject={setSelectedProject} user={user} />
            </TabsContent>

            <TabsContent value="pending">
              <ProjectGrid projects={pendingProjects} setSelectedProject={setSelectedProject} user={user} />
            </TabsContent>

            <TabsContent value="in-progress">
              <ProjectGrid projects={inProgressProjects} setSelectedProject={setSelectedProject} user={user} />
            </TabsContent>

            <TabsContent value="completed">
              <ProjectGrid projects={completedProjects} setSelectedProject={setSelectedProject} user={user} />
            </TabsContent>
          </Tabs>

          {projects.length === 0 && (
            <Card className="p-12 text-center">
              <Briefcase className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl text-primary mb-2">No Projects Yet</h3>
              <p className="text-muted-foreground">Check back soon for new commission opportunities</p>
            </Card>
          )}
        </div>
      </section>

      {/* Application Modal */}
      {selectedProject && (
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Apply to Project: {selectedProject.title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg mb-2">Project Details</h3>
                <p className="text-muted-foreground mb-4">{selectedProject.description}</p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Budget:</span>
                    <span className="ml-2">{selectedProject.budget}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Deadline:</span>
                    <span className="ml-2">{selectedProject.deadline}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="application-message">Your Application Message *</Label>
                <Textarea
                  id="application-message"
                  value={applicationMessage}
                  onChange={(e) => setApplicationMessage(e.target.value)}
                  placeholder="Explain why you're the perfect fit for this project, your relevant experience, and your approach..."
                  rows={6}
                />
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={handleApply}
                  disabled={!applicationMessage.trim()}
                  className="flex-1 bg-primary"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Application
                </Button>
                <Button variant="outline" onClick={() => setSelectedProject(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function ProjectGrid({ projects, setSelectedProject, user }: { 
  projects: Project[]; 
  setSelectedProject: (project: Project) => void;
  user: any;
}) {
  const { isLoggedIn, setShowLoginModal } = useApp();

  const handleApplyClick = (project: Project) => {
    if (!isLoggedIn) {
      setShowLoginModal(true);
      return;
    }
    if (!user?.isArtist) {
      toast.error('Only artists can apply to projects. Please become an artist first.');
      return;
    }
    setSelectedProject(project);
  };

  const hasApplied = (project: Project) => {
    return project.applications.some(app => app.artistId === user?.id);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {projects.map((project) => (
        <Card key={project.id} className="p-6 hover:shadow-spiritual-hover transition-shadow duration-300">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-2xl text-primary mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground mb-1">
                by {project.clientName}
              </p>
            </div>
            <Badge 
              variant={
                project.status === 'completed' ? 'default' : 
                project.status === 'in-progress' ? 'secondary' : 
                'outline'
              }
            >
              {project.status}
            </Badge>
          </div>

          <p className="text-muted-foreground mb-6 line-clamp-3">{project.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <DollarSign className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">Budget:</span>
              <span>{project.budget}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-accent" />
              <span className="text-muted-foreground">Deadline:</span>
              <span>{project.deadline}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <span className="text-sm text-muted-foreground">
              {project.applications.length} application{project.applications.length !== 1 ? 's' : ''}
            </span>
            {project.status === 'pending' && (
              hasApplied(project) ? (
                <Button disabled variant="outline" className="gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Applied
                </Button>
              ) : (
                <Button onClick={() => handleApplyClick(project)} className="bg-primary">
                  Apply Now
                </Button>
              )
            )}
          </div>
        </Card>
      ))}
    </div>
  );
}
