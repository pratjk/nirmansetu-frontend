import React, { useState } from 'react';
import { Plus, MapPin, IndianRupee, Clock, PlayCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Project, Bid, ProjectType } from '@/data/mockData';
import { useProjectsDB } from '@/lib/store';

export function ClientDashboard() {
  const [activeTab, setActiveTab] = useState<'projects' | 'post'>('projects');
  const { projects, addProject } = useProjectsDB();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedBid, setSelectedBid] = useState<Bid | null>(null);

  const currentProject = projects.find(p => p.id === selectedProject?.id) || null;

  // Form State
  const [postForm, setPostForm] = useState({
    type: 'Plot Construction' as ProjectType,
    title: '',
    budgetRange: '₹10 L - ₹25 L',
    location: '',
    description: ''
  });

  const handlePostProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newProj = addProject(postForm);
    alert("Project posted successfully!");
    setPostForm({
      type: 'Plot Construction',
      title: '',
      budgetRange: '₹10 L - ₹25 L',
      location: '',
      description: ''
    });
    setActiveTab('projects');
  };

  const handleAcceptBid = () => {
    alert("Bid accepted! Redirecting to Escrow payment... (Mock)");
    setSelectedBid(null);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-900">Client Dashboard</h1>
          <p className="text-slate-500">Manage your construction and renovation projects.</p>
        </div>
        <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => { setActiveTab('projects'); setSelectedProject(null); setSelectedBid(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'projects' ? 'bg-white text-brand-900 shadow-sm' : 'text-slate-600 hover:text-brand-900'}`}
          >
            My Projects
          </button>
          <button 
            onClick={() => { setActiveTab('post'); setSelectedProject(null); setSelectedBid(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center ${activeTab === 'post' ? 'bg-white text-brand-900 shadow-sm' : 'text-slate-600 hover:text-brand-900'}`}
          >
            <Plus className="w-4 h-4 mr-1" /> Post New
          </button>
        </div>
      </div>

      {activeTab === 'post' && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Post a New Project</CardTitle>
            <CardDescription>Provide details so professionals can give you accurate video quotations.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePostProject} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">Project Type</label>
                <select 
                  className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900"
                  value={postForm.type}
                  onChange={(e) => setPostForm({...postForm, type: e.target.value as ProjectType})}
                >
                  <option>Plot Construction</option>
                  <option>Renovation</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">Project Title</label>
                <Input 
                  placeholder="e.g., 3BHK Villa Construction in Whitefield" 
                  required 
                  value={postForm.title}
                  onChange={(e) => setPostForm({...postForm, title: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Budget Range</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-900"
                    value={postForm.budgetRange}
                    onChange={(e) => setPostForm({...postForm, budgetRange: e.target.value})}
                  >
                    <option>₹10 L - ₹25 L</option>
                    <option>₹25 L - ₹50 L</option>
                    <option>₹50 L - ₹1 Cr</option>
                    <option>₹1 Cr - ₹2 Cr</option>
                    <option>₹2 Cr+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Location</label>
                  <Input 
                    placeholder="City, Area" 
                    required 
                    value={postForm.location}
                    onChange={(e) => setPostForm({...postForm, location: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-900">Detailed Description</label>
                <Textarea 
                  placeholder="Describe your requirements, plot size, preferred materials, etc." 
                  className="min-h-[120px]" 
                  required 
                  value={postForm.description}
                  onChange={(e) => setPostForm({...postForm, description: e.target.value})}
                />
              </div>
              <Button type="submit" className="w-full">Post Project for Bidding</Button>
            </form>
          </CardContent>
        </Card>
      )}

      {activeTab === 'projects' && !currentProject && (
        <div className="grid gap-6">
          {projects.filter(p => p.clientId === 'c1').map(project => (
            <Card key={project.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedProject(project)}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant={project.status === 'Open' ? 'trust' : 'secondary'}>{project.status}</Badge>
                      <span className="text-sm text-slate-500">{project.type}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-brand-900">{project.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                      <div className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {project.location}</div>
                      <div className="flex items-center"><IndianRupee className="w-4 h-4 mr-1" /> {project.budgetRange}</div>
                      <div className="flex items-center"><Clock className="w-4 h-4 mr-1" /> Posted {new Date(project.postedAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <div className="text-center p-3 bg-slate-50 rounded-lg border border-slate-100 min-w-[120px]">
                      <div className="text-2xl font-bold text-brand-900">{project.bids.length}</div>
                      <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Bids Received</div>
                    </div>
                    <Button variant="outline" size="sm">View Bids <ArrowRight className="w-4 h-4 ml-1" /></Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {currentProject && !selectedBid && (
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedProject(null)} className="mb-4 -ml-4">
            ← Back to Projects
          </Button>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-brand-900 mb-2">{currentProject.title}</h2>
                <p className="text-slate-600">{currentProject.description}</p>
              </div>
              <Badge variant="trust">{currentProject.status}</Badge>
            </div>
          </div>

          <h3 className="text-xl font-semibold text-brand-900 mt-8 mb-4">Received Quotations ({currentProject.bids.length})</h3>
          
          {currentProject.bids.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200 border-dashed">
              <p className="text-slate-500">No bids received yet. We are notifying verified professionals.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {currentProject.bids.map(bid => (
                <Card key={bid.id} className="overflow-hidden flex flex-col">
                  <div className="bg-slate-900 aspect-video relative flex items-center justify-center group cursor-pointer" onClick={() => setSelectedBid(bid)}>
                    {/* Mock Video Thumbnail */}
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                    <PlayCircle className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all z-10" />
                    <div className="absolute bottom-4 left-4 z-10">
                      <Badge variant="gold" className="bg-gold-500/90 text-white border-none">Video Quotation</Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center space-x-3">
                        <img src={bid.professional?.avatarUrl} alt={bid.professional?.name} className="w-10 h-10 rounded-full" />
                        <div>
                          <div className="font-semibold flex items-center">
                            {bid.professional?.name}
                            {bid.professional?.isVerified && <CheckCircle2 className="w-4 h-4 text-trust-500 ml-1" />}
                          </div>
                          <div className="text-xs text-slate-500">{bid.professional?.company}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg text-brand-900">₹{(bid.amount / 100000).toFixed(2)} L</div>
                        <div className="text-xs text-slate-500">Proposed Quote</div>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 line-clamp-2 mb-4 flex-1">{bid.message}</p>
                    <Button className="w-full" onClick={() => setSelectedBid(bid)}>Watch Video & Review</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      {selectedBid && (
        <div className="max-w-4xl mx-auto space-y-6">
          <Button variant="ghost" onClick={() => setSelectedBid(null)} className="mb-4 -ml-4">
            ← Back to Quotations
          </Button>

          <div className="bg-black rounded-xl overflow-hidden aspect-video relative shadow-xl">
             {/* Mock Video Player */}
             <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white space-y-4">
                  <PlayCircle className="w-20 h-20 mx-auto opacity-50" />
                  <p className="text-lg font-medium">Playing Video Quotation from {selectedBid.professional?.name}</p>
                  <p className="text-sm text-slate-400">"Hello, I've reviewed your requirements for the {currentProject?.type}..."</p>
                </div>
             </div>
             {/* Player Controls Mock */}
             <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/80 to-transparent flex items-center px-4">
                <div className="w-full h-1 bg-slate-600 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-trust-500" />
                </div>
             </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Quotation Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-1">Message from Professional</h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{selectedBid.message}</p>
                  </div>
                  <div className="pt-4 border-t border-slate-100">
                    <h4 className="text-sm font-semibold text-slate-900 mb-3">Proposed Breakdown (Mock)</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between"><span className="text-slate-600">Materials (Premium)</span><span>₹{(selectedBid.amount * 0.6).toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-slate-600">Labor & Execution</span><span>₹{(selectedBid.amount * 0.3).toLocaleString()}</span></div>
                      <div className="flex justify-between"><span className="text-slate-600">Design & Architecture</span><span>₹{(selectedBid.amount * 0.1).toLocaleString()}</span></div>
                      <div className="flex justify-between font-bold text-brand-900 pt-2 border-t border-slate-100"><span>Total Quote</span><span>₹{selectedBid.amount.toLocaleString()}</span></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card className="border-trust-200 bg-trust-50/50">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-12 h-12 bg-trust-100 text-trust-600 rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-900 text-lg">Ready to Hire?</h3>
                    <p className="text-sm text-slate-600 mt-1 mb-4">Your payment will be held securely in Escrow until milestones are approved.</p>
                  </div>
                  <Button variant="trust" className="w-full text-lg h-12" onClick={handleAcceptBid}>
                    Accept Bid & Pay Escrow
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <img src={selectedBid.professional?.avatarUrl} alt="" className="w-12 h-12 rounded-full" />
                    <div>
                      <div className="font-semibold">{selectedBid.professional?.name}</div>
                      <div className="text-xs text-slate-500">{selectedBid.professional?.company}</div>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-slate-500">Rating</span><span className="font-medium text-brand-900">★ {selectedBid.professional?.rating}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Projects</span><span className="font-medium text-brand-900">{selectedBid.professional?.completedProjects}</span></div>
                    <div className="flex justify-between"><span className="text-slate-500">Verified</span><span className="font-medium text-trust-600">{selectedBid.professional?.isVerified ? 'Yes' : 'No'}</span></div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Need to import ArrowRight
import { ArrowRight } from 'lucide-react';
