import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Hammer, Video, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MOCK_PROFESSIONALS } from '@/data/mockData';

export function LandingPage() {
  const verifiedPros = MOCK_PROFESSIONALS.filter(p => p.isVerified);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-brand-900 text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <Badge variant="trust" className="bg-trust-500/20 text-trust-100 border-trust-500/30 mb-4">
              <ShieldCheck className="w-4 h-4 mr-1" /> India's Most Trusted Construction Marketplace
            </Badge>
            <h1 className="font-serif text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
              Build your dream.<br />
              <span className="text-slate-300">Without the nightmare.</span>
            </h1>
            <p className="text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Connect with verified builders and architects. Receive detailed video quotations, compare transparently, and build with confidence using our secure escrow system.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8" asChild>
                <Link to="/client">
                  Post a Project <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-14 px-8 bg-transparent border-slate-600 text-white hover:bg-slate-800 hover:text-white" asChild>
                <Link to="/professional">
                  Join as Professional
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-900 mb-4">How NirmanSetu Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">A transparent, reverse-auction model designed to bring you the best value and highest quality.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-none shadow-md bg-white">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-brand-50 rounded-2xl flex items-center justify-center text-brand-900 mb-6">
                  <Hammer className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold">1. Post Your Project</h3>
                <p className="text-slate-600 leading-relaxed">Describe your plot construction or renovation needs. Set your budget and timeline.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white relative">
              <div className="absolute -top-4 -right-4">
                <Badge variant="gold" className="shadow-sm">Unique Feature</Badge>
              </div>
              <CardContent className="pt-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-trust-50 rounded-2xl flex items-center justify-center text-trust-600 mb-6">
                  <Video className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold">2. Receive Video Quotes</h3>
                <p className="text-slate-600 leading-relaxed">Professionals bid with detailed video explanations of their approach and material choices.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-md bg-white">
              <CardContent className="pt-8 text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-brand-50 rounded-2xl flex items-center justify-center text-brand-900 mb-6">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold">3. Hire Securely</h3>
                <p className="text-slate-600 leading-relaxed">Compare bids, check reviews, and hire. Payments are secured in escrow until milestones are met.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Verified Professionals Showcase */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <Badge variant="gold" className="mb-4">Premium Network</Badge>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-brand-900 mb-4">Meet Our Verified Professionals</h2>
              <p className="text-slate-600">Top-rated builders and architects who have passed our rigorous 50-point quality and background check.</p>
            </div>
            <Button variant="link" className="mt-4 md:mt-0 px-0" asChild>
              <Link to="/professional">View all professionals <ArrowRight className="ml-1 w-4 h-4" /></Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {verifiedPros.map(pro => (
              <Card key={pro.id} className="overflow-hidden group hover:shadow-lg transition-all duration-300 border-slate-200">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <img src={pro.avatarUrl} alt={pro.name} className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm" />
                      <div>
                        <h3 className="font-semibold text-lg flex items-center">
                          {pro.name}
                          <CheckCircle2 className="w-4 h-4 text-trust-500 ml-1" />
                        </h3>
                        <p className="text-sm text-slate-500">{pro.company}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mb-6 text-sm">
                    <div className="flex items-center text-amber-500">
                      <Star className="w-4 h-4 fill-current mr-1" />
                      <span className="font-medium text-slate-700">{pro.rating}</span>
                      <span className="text-slate-400 ml-1">({pro.reviews})</span>
                    </div>
                    <div className="text-slate-300">•</div>
                    <div className="text-slate-600">
                      <span className="font-medium text-slate-900">{pro.completedProjects}</span> Projects
                    </div>
                    <div className="text-slate-300">•</div>
                    <div className="text-slate-600">{pro.type}</div>
                  </div>

                  <Button variant="outline" className="w-full group-hover:bg-brand-900 group-hover:text-white transition-colors">
                    View Profile
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
