'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, Truck, BarChart3, Package, Users, ArrowRight, Menu, X, Star, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';
import ThemeSwitcher from '@/components/ThemeSwitcher';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto min-h-screen bg-background text-foreground flex flex-col font-sans overflow-x-hidden">
      {/* 2. Header / Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tighter">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">OMS</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#couriers" className="hover:text-primary transition-colors">Couriers</Link>
            <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
            <Link href="/login" className="hover:text-primary transition-colors">Login</Link>
            <Link href="/login">
              <Button className="rounded-full px-6 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-700 shadow-lg shadow-primary/20 transition-all hover:scale-105">
                Get Started
              </Button>
            </Link>
            <ThemeSwitcher />
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2 text-muted-foreground hover:text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b bg-background/95 backdrop-blur-xl p-4 space-y-4 absolute w-full z-50 animate-in slide-in-from-top-5">
            <Link href="#features" className="block text-sm font-medium p-2 hover:bg-muted rounded-md" onClick={() => setMobileMenuOpen(false)}>Features</Link>
            <Link href="#couriers" className="block text-sm font-medium p-2 hover:bg-muted rounded-md" onClick={() => setMobileMenuOpen(false)}>Couriers</Link>
            <Link href="#pricing" className="block text-sm font-medium p-2 hover:bg-muted rounded-md" onClick={() => setMobileMenuOpen(false)}>Pricing</Link>
            <div className="pt-2 flex flex-col gap-3">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full rounded-full">Login</Button>
              </Link>
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600">Get Started</Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* 3. Hero Section */}
        <section className="relative py-24 md:py-32 px-4 md:px-6 text-center overflow-hidden">
          {/* Background Gradients */}
          <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]"></div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 rounded-full blur-[120px] -z-10 opacity-50"></div>
          
          <div className="container mx-auto max-w-5xl space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm text-blue-600 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-400 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <span className="flex h-2 w-2 rounded-full bg-blue-600"></span>
              Built for Bangladesh Merchants 🇧🇩
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
              Manage Orders & Deliveries <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">All in One Place</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
              Stop juggling spreadsheets. Create orders, assign couriers like SteadFast & Paperfly, track deliveries, and view reports — all from a single, beautiful dashboard.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
              <Link href="/login">
                <Button size="lg" className="h-14 px-8 text-lg gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-xl shadow-blue-500/25 transition-all hover:scale-105">
                  Start Free <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 hover:bg-muted/50 transition-all hover:scale-105">
                Watch Demo
              </Button>
            </div>
            
            {/* Dashboard Preview Mockup */}
            <div className="mt-16 relative mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20"></div>
              <div className="relative rounded-xl border bg-background/50 backdrop-blur-sm shadow-2xl overflow-hidden">
                <div className="absolute top-0 w-full h-10 bg-muted/50 border-b flex items-center px-4 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="pt-10 bg-muted/10 aspect-[16/9] flex items-center justify-center text-muted-foreground">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                      <BarChart3 className="h-10 w-10 text-blue-600 dark:text-blue-400" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2 text-foreground">Interactive Dashboard</h3>
                    <p className="max-w-md mx-auto">Real-time analytics, order tracking, and courier performance at a glance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Problem Statement Section */}
        <section className="py-24 px-4 md:px-6 bg-muted/30 relative">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Why Merchants Struggle?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Stop managing your business with messy spreadsheets and multiple tabs. It's time for a change.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { icon: XCircle, color: 'text-red-500', title: 'Spreadsheet Chaos', desc: 'Managing orders in Excel causes mistakes, lost data, and endless confusion.' },
                { icon: XCircle, color: 'text-red-500', title: 'Multiple Portals', desc: 'Logging into 5 different courier sites to check status wastes hours every day.' },
                { icon: XCircle, color: 'text-red-500', title: 'No Visibility', desc: 'No clear view on returns, failed deliveries, or pending COD payments.' }
              ].map((item, i) => (
                <Card key={i} className="border-none shadow-lg bg-background/50 backdrop-blur-sm hover:shadow-xl transition-all hover:-translate-y-1 duration-300">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center mb-4`}>
                      <item.icon className={`h-6 w-6 ${item.color}`} />
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Core Features Section */}
        <section id="features" className="py-24 px-4 md:px-6 relative overflow-hidden">
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px] -z-10"></div>
          
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-20">
              <Badge variant="outline" className="mb-4 border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900 dark:bg-blue-950/30 dark:text-blue-400">Features</Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">Everything You Need to Scale</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Powerful features designed specifically for the unique needs of Bangladeshi e-commerce.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { icon: Package, title: 'Order Management', desc: 'Create, update, and delete orders easily. Store customer details and manage COD/prepaid status.' },
                { icon: Truck, title: 'Multi-Courier Support', desc: 'Integrated with SteadFast, Paperfly, and Sundarban. Switch couriers with one click.' },
                { icon: Users, title: 'Multiple Accounts', desc: 'Add multiple merchant accounts for different stores and assign them per order.' },
                { icon: CheckCircle, title: 'Real-Time Tracking', desc: 'Auto-sync courier status. See Delivered, Returned, and Hold status instantly.' },
                { icon: BarChart3, title: 'Reports & Analytics', desc: 'Track delivery success rates, return ratios, and courier performance.' },
                { icon: ShieldCheck, title: 'Secure Data', desc: 'Your customer data is encrypted and secure. We prioritize your privacy.' }
              ].map((feature, i) => (
                <div key={i} className="group p-8 rounded-2xl border bg-card hover:bg-accent/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Courier Integrations Section */}
        <section id="couriers" className="py-24 px-4 md:px-6 bg-gradient-to-b from-muted/30 to-background border-y">
          <div className="container mx-auto text-center max-w-4xl">
            <h2 className="text-3xl font-bold mb-8">Integrated with Top Couriers</h2>
            <p className="text-lg text-muted-foreground mb-16">Official merchant API integrations with leading courier services in Bangladesh.</p>
            
            <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20">
              {['SteadFast', 'Paperfly', 'Sundarban', 'RedX', 'Pathao'].map((courier, i) => (
                <div key={i} className="text-3xl font-bold text-muted-foreground/40 hover:text-foreground transition-all duration-500 cursor-default select-none hover:scale-110">
                  {courier}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. How It Works Section */}
        <section className="py-24 px-4 md:px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">How It Works</h2>
              <p className="text-xl text-muted-foreground">Simple workflow to streamline your operations.</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8 relative">
              {[
                { title: 'Create Order', desc: 'Enter customer details' },
                { title: 'Select Courier', desc: 'Choose best service' },
                { title: 'Dispatch', desc: 'Generate tracking ID' },
                { title: 'Track & Report', desc: 'Monitor performance' },
              ].map((step, i) => (
                <div key={i} className="text-center relative z-10 group">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-primary/20 shadow-lg flex items-center justify-center text-2xl font-bold mx-auto mb-6 group-hover:border-primary group-hover:scale-110 transition-all duration-300 dark:bg-background">
                    <span className="bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </div>
              ))}
              {/* Connecting line */}
              <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-border to-transparent -z-0" />
            </div>
          </div>
        </section>

        {/* 8. Target Audience Section */}
        <section className="py-20 px-4 md:px-6 bg-blue-50/50 dark:bg-blue-950/10">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-12">Who Is This For?</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              {['Facebook Sellers', 'Online Shops', 'SME Businesses', 'WhatsApp Sellers'].map((audience) => (
                <div key={audience} className="bg-background p-6 rounded-xl shadow-sm border font-semibold text-lg hover:border-primary/50 transition-colors">
                  {audience}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Pricing Section */}
        <section id="pricing" className="py-24 px-4 md:px-6">
          <div className="container mx-auto max-w-5xl">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple Pricing</h2>
              <p className="text-xl text-muted-foreground">Choose the plan that fits your business.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Free Plan */}
              <Card className="flex flex-col border-muted hover:border-border transition-all hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-muted-foreground">Free</CardTitle>
                  <div className="text-4xl font-bold mt-4">৳0<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <p className="text-muted-foreground">Perfect for new sellers just starting out.</p>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> 50 Orders/mo</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> 1 Courier Account</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> Basic Reports</li>
                  </ul>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link href="/login" className="block">
                    <Button variant="outline" className="w-full h-12 rounded-lg text-base">Start Free</Button>
                  </Link>
                </div>
              </Card>

              {/* Starter Plan */}
              <Card className="flex flex-col relative overflow-hidden border-primary shadow-2xl scale-105 z-10">
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 border-none px-3 py-1">Popular</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-primary font-bold">Starter</CardTitle>
                  <div className="text-4xl font-bold mt-4">৳500<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <p className="text-muted-foreground">For growing businesses scaling up.</p>
                  <ul className="space-y-3 text-sm font-medium">
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" /> 500 Orders/mo</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" /> 3 Courier Accounts</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" /> Advanced Analytics</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-blue-600 flex-shrink-0" /> Priority Support</li>
                  </ul>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link href="/login" className="block">
                    <Button className="w-full h-12 rounded-lg text-base bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg shadow-blue-500/20">Get Started</Button>
                  </Link>
                </div>
              </Card>

              {/* Business Plan */}
              <Card className="flex flex-col border-muted hover:border-border transition-all hover:shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl text-muted-foreground">Business</CardTitle>
                  <div className="text-4xl font-bold mt-4">৳1500<span className="text-base font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="flex-1 space-y-6">
                  <p className="text-muted-foreground">For high volume sellers and teams.</p>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> Unlimited Orders</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> Unlimited Couriers</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> Custom Reports</li>
                    <li className="flex items-center gap-3"><CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" /> API Access</li>
                  </ul>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Link href="/login" className="block">
                    <Button variant="outline" className="w-full h-12 rounded-lg text-base">Contact Sales</Button>
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 10. Final Call-to-Action */}
        <section className="py-24 px-4 md:px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 -z-10"></div>
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 -z-10"></div>
          
          <div className="container mx-auto max-w-4xl text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Start Managing Orders the Smart Way</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">Join thousands of Bangladeshi merchants who trust OMS for their deliveries. No credit card required.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/signup">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto h-14 px-8 text-lg font-bold rounded-full shadow-xl hover:scale-105 transition-transform">
                  Start Free Now
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg rounded-full bg-transparent border-white/30 text-white hover:bg-white/10 hover:text-white hover:border-white transition-all">
                  Login to Account
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 11. Footer Section */}
      <footer className="py-16 px-4 md:px-6 border-t bg-muted/20">
        <div className="container mx-auto grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="font-bold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent inline-block">OMS</div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The complete order management solution built for the next generation of Bangladeshi merchants.
            </p>
            <div className="flex gap-4">
              {/* Social placeholders */}
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
                <span className="sr-only">Facebook</span>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </div>
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary/10 hover:text-primary transition-colors cursor-pointer">
                <span className="sr-only">Twitter</span>
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#features" className="hover:text-primary transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              <li><Link href="#couriers" className="hover:text-primary transition-colors">Couriers</Link></li>
              <li><Link href="/login" className="hover:text-primary transition-colors">Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                WhatsApp Support
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                support@oms.com.bd
              </li>
              <li className="mt-4 text-xs">
                Dhaka, Bangladesh
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-16 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} OMS Bangladesh. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
