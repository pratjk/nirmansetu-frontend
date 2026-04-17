import React, { useState } from 'react';
import { MapPin, IndianRupee, Clock, Video, Wallet, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Project, MOCK_PROFESSIONALS } from '@/data/mockData';
import { useProjectsDB, useWalletDB } from '@/lib/store';

export function ProfessionalDashboard() {
  const [activeTab, setActiveTab] = useState<'leads' | 'wallet'>('leads');
  const [selectedLead, setSelectedLead] = useState<Project | null>(null);
  const { projects, addBid } = useProjectsDB();
  const { wallet, updateWallet } = useWalletDB();

  // Form State
  const [bidForm, setBidForm] = useState({
    amount: '',
    videoUrl: '',
    message: ''
  });

  const currentLead = projects.find(p => p.id === selectedLead?.id) || null;

  const handleBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentLead) return;
    
    if (wallet.credits < 1) {
      alert("Not enough Bid Credits. Please purchase more from the Wallet tab.");
      return;
    }
    
    // Add bid to the DB
    addBid(currentLead.id, {
      amount: Number(bidForm.amount),
      message: bidForm.message,
      videoQuotationUrl: bidForm.videoUrl,
      professionalId: 'p1', // Mocking logged-in pro
      professional: MOCK_PROFESSIONALS[0],
    });

    updateWallet({ credits: wallet.credits - 1 });
    alert("Video Quotation and Bid submitted successfully! 1 Credit deducted.");
    setBidForm({ amount: '', videoUrl: '', message: '' });
    setSelectedLead(null);
  };

  const handleUpgrade = () => {
    alert("Redirecting to payment gateway for Verified Badge subscription... (Mock)");
    updateWallet({ isVerified: true });
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-900">Professional Dashboard</h1>
          <p className="text-slate-500">Find projects, submit video quotes, and manage your business.</p>
        </div>
        <div className="flex space-x-2 bg-slate-100 p-1 rounded-lg">
          <button 
            onClick={() => { setActiveTab('leads'); setSelectedLead(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${activeTab === 'leads' ? 'bg-white text-brand-900 shadow-sm' : 'text-slate-600 hover:text-brand-900'}`}
          >
            Lead Board
          </button>
          <button 
            onClick={() => { setActiveTab('wallet'); setSelectedLead(null); }}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors flex items-center ${activeTab === 'wallet' ? 'bg-white text-brand-900 shadow-sm' : 'text-slate-600 hover:text-brand-900'}`}
          >
            <Wallet className="w-4 h-4 mr-1" /> Wallet & Upgrades
          </button>
        </div>
      </div>

      {activeTab === 'leads' && !selectedLead && (
        <div className="space-y-6">
          <div className="flex justify-between items-center bg-brand-50 p-4 rounded-xl border border-brand-100">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 text-brand-600" />
              <span className="text-sm font-medium text-brand-900">You have {wallet.credits} Bid Credits remaining.</span>
            </div>
            <Button variant="outline" size="sm" onClick={() => setActiveTab('wallet')}>Buy More</Button>
          </div>

          <div className="grid gap-6">
            {projects.map(lead => (
              <Card key={lead.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{lead.type}</Badge>
                        <span className="text-xs text-slate-500 flex items-center"><Clock className="w-3 h-3 mr-1" /> Posted {new Date(lead.postedAt).toLocaleDateString()}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-brand-900">{lead.title}</h3>
                      <p className="text-sm text-slate-600 line-clamp-2 max-w-2xl">{lead.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm font-medium text-slate-700 pt-2">
                        <div className="flex items-center"><MapPin className="w-4 h-4 mr-1 text-slate-400" /> {lead.location}</div>
                        <div className="flex items-center"><IndianRupee className="w-4 h-4 mr-1 text-slate-400" /> Client Budget: {lead.budgetRange}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end space-y-3 min-w-[140px]">
                      <div className="text-sm text-slate-500">{lead.bids.length} competing bids</div>
                      <Button className="w-full" onClick={() => setSelectedLead(lead)}>
                        <Video className="w-4 h-4 mr-2" /> Submit Quote
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {currentLead && (
        <div className="max-w-3xl mx-auto space-y-6">
          <Button variant="ghost" onClick={() => setSelectedLead(null)} className="mb-4 -ml-4">
            ← Back to Lead Board
          </Button>

          <Card>
            <CardHeader className="bg-slate-50 border-b border-slate-100 rounded-t-xl">
              <div className="flex justify-between items-start">
                <div>
                  <Badge variant="secondary" className="mb-2">{currentLead.type}</Badge>
                  <CardTitle className="text-2xl">{currentLead.title}</CardTitle>
                </div>
                <div className="text-right">
                  <div className="text-sm text-slate-500">Client Budget</div>
                  <div className="font-bold text-lg text-brand-900">{currentLead.budgetRange}</div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div>
                <h4 className="text-sm font-semibold text-slate-900 mb-2">Project Description</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{currentLead.description}</p>
              </div>
              <div className="flex items-center space-x-4 text-sm text-slate-600">
                <div className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {currentLead.location}</div>
                <div className="flex items-center"><Clock className="w-4 h-4 mr-1" /> Posted {new Date(currentLead.postedAt).toLocaleDateString()}</div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-brand-200 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Video className="w-5 h-5 mr-2 text-brand-600" />
                Submit Video Quotation
              </CardTitle>
              <CardDescription>
                Stand out by recording a personalized video explaining your approach, materials, and timeline. 
                <span className="block mt-1 font-medium text-brand-700">Cost: 1 Bid Credit</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleBidSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Total Quotation Amount (₹)</label>
                  <Input type="number" placeholder="e.g. 1500000" required min="10000" value={bidForm.amount} onChange={(e) => setBidForm({...bidForm, amount: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Video Link (YouTube/Vimeo/Drive)</label>
                  <Input type="url" placeholder="https://..." required value={bidForm.videoUrl} onChange={(e) => setBidForm({...bidForm, videoUrl: e.target.value})} />
                  <p className="text-xs text-slate-500">Record a 2-3 minute video explaining your quote. Clients are 4x more likely to hire pros who submit videos.</p>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900">Cover Message</label>
                  <Textarea placeholder="Briefly highlight your experience and why you are the best fit for this project." className="min-h-[100px]" required value={bidForm.message} onChange={(e) => setBidForm({...bidForm, message: e.target.value})} />
                </div>
                <Button type="submit" className="w-full text-lg h-12" disabled={wallet.credits < 1}>
                  Submit Bid & Video
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === 'wallet' && (
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Credits Section */}
          <Card>
            <CardHeader>
              <CardTitle>Bid Credits</CardTitle>
              <CardDescription>You need credits to submit quotations to clients.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <div className="text-sm text-slate-500 font-medium mb-1">Available Credits</div>
                  <div className="text-4xl font-bold text-brand-900">{wallet.credits}</div>
                </div>
                <Wallet className="w-12 h-12 text-slate-300" />
              </div>
              
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-slate-900">Purchase More</h4>
                <Button variant="outline" className="w-full justify-between h-12" onClick={() => { alert("Mock Payment"); updateWallet({ credits: wallet.credits + 10 }) }}>
                  <span>10 Credits</span>
                  <span className="font-bold">₹999</span>
                </Button>
                <Button variant="outline" className="w-full justify-between h-12 border-brand-200 bg-brand-50" onClick={() => { alert("Mock Payment"); updateWallet({ credits: wallet.credits + 25 }) }}>
                  <span>25 Credits <Badge variant="secondary" className="ml-2 text-[10px]">Popular</Badge></span>
                  <span className="font-bold">₹1,999</span>
                </Button>
                <Button variant="outline" className="w-full justify-between h-12" onClick={() => { alert("Mock Payment"); updateWallet({ credits: wallet.credits + 50 }) }}>
                  <span>50 Credits</span>
                  <span className="font-bold">₹3,499</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Verification Section */}
          <Card className={`relative overflow-hidden ${wallet.isVerified ? 'border-trust-200 bg-trust-50/30' : 'border-gold-200'}`}>
            {!wallet.isVerified && (
              <div className="absolute top-0 right-0 bg-gold-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                RECOMMENDED
              </div>
            )}
            <CardHeader>
              <CardTitle className="flex items-center">
                Verified Badge 
                {wallet.isVerified && <CheckCircle2 className="w-5 h-5 text-trust-500 ml-2" />}
              </CardTitle>
              <CardDescription>Build trust and win more projects.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {wallet.isVerified ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-trust-100 text-trust-600 rounded-full flex items-center justify-center mx-auto">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-brand-900">You are Verified!</h3>
                    <p className="text-sm text-slate-600 mt-2">Your profile now shows the trust badge to all clients. Subscription active.</p>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-trust-500 mr-2 mt-0.5 shrink-0" /> Stand out with a Verified Badge on your profile and bids.</li>
                    <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-trust-500 mr-2 mt-0.5 shrink-0" /> Rank higher in the Client's quotation viewer.</li>
                    <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-trust-500 mr-2 mt-0.5 shrink-0" /> Get 5 free Bid Credits every month.</li>
                    <li className="flex items-start"><CheckCircle2 className="w-4 h-4 text-trust-500 mr-2 mt-0.5 shrink-0" /> 50-point background and quality check included.</li>
                  </ul>
                  <div className="pt-4 border-t border-slate-100">
                    <div className="flex items-end justify-between mb-4">
                      <div>
                        <div className="text-2xl font-bold text-brand-900">₹4,999</div>
                        <div className="text-xs text-slate-500">per year</div>
                      </div>
                    </div>
                    <Button variant="gold" className="w-full text-lg h-12" onClick={handleUpgrade}>
                      Upgrade to Verified
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
