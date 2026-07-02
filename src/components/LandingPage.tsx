import React from "react";
import { motion } from "motion/react";
import { 
  FolderGit2, 
  Layers, 
  TrendingUp, 
  Users2, 
  BellRing, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle2, 
  Briefcase,
  Sparkles,
  Trello
} from "lucide-react";

interface LandingPageProps {
  onGetStarted: () => void;
  onLiveDemo: () => void;
  onLoginClick: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onGetStarted,
  onLiveDemo,
  onLoginClick
}) => {
  return (
    <div className="min-h-screen bg-brand-bg text-brand-text-primary font-sans antialiased selection:bg-brand-primary-container selection:text-brand-primary">
      
      {/* 1. Navbar */}
      <header className="sticky top-0 z-40 bg-brand-bg/85 backdrop-blur-md border-b border-brand-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-brand-primary flex items-center justify-center text-white shadow-sm shadow-brand-primary/20">
              <Trello className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight text-brand-primary">
              Collab<span className="text-brand-accent-gold">Flow</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-brand-text-secondary">
            <a href="#features" className="hover:text-brand-primary transition-colors">Features</a>
            <a href="#showcase" className="hover:text-brand-primary transition-colors">Showcase</a>
            <a href="#pricing" className="hover:text-brand-primary transition-colors">Pricing</a>
            <a href="#testimonials" className="hover:text-brand-primary transition-colors">Testimonials</a>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={onLoginClick}
              className="px-4 py-2 text-sm font-medium text-brand-primary hover:text-brand-primary-hover hover:underline transition-all"
            >
              Sign In
            </button>
            <button 
              onClick={onGetStarted}
              className="px-4 py-2 text-sm font-medium bg-brand-primary text-white rounded-xl shadow-sm hover:bg-brand-primary-hover transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative overflow-hidden py-16 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-12 items-center">
          
          {/* Left Text */}
          <div className="md:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-brand-primary/20 text-brand-primary rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-brand-accent-gold" />
              Meet CollabFlow 2.0
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text-primary leading-[1.1]">
              Manage Projects Together.<br />
              <span className="text-brand-primary">Deliver Work Faster.</span>
            </h1>
            <p className="text-brand-text-secondary text-base sm:text-lg max-w-lg leading-relaxed">
              A collaborative, calm workspace designed to organize tasks, track progress, and help teams stay aligned without the noise of typical project tools.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button 
                onClick={onGetStarted}
                className="px-6 py-3.5 bg-brand-primary text-white rounded-xl font-medium shadow-md hover:bg-brand-primary-hover hover:shadow-lg transition-all flex items-center gap-2 group"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={onLiveDemo}
                className="px-6 py-3.5 bg-white text-brand-primary border border-brand-primary/20 hover:border-brand-primary/40 rounded-xl font-medium shadow-sm hover:shadow transition-all flex items-center gap-2"
              >
                Live Demo
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </button>
            </div>
            <div className="flex items-center gap-6 pt-4 text-xs text-brand-text-secondary">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary" /> No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-brand-primary" /> Free, instant setup
              </span>
            </div>
          </div>

          {/* Right Visual (Interactive/Animated Dashboard Preview) */}
          <div className="md:col-span-6">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white p-5 rounded-2xl shadow-xl border border-brand-border overflow-hidden"
            >
              {/* Header inside mock app */}
              <div className="flex items-center justify-between border-b border-brand-border pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="text-xs font-semibold text-brand-text-secondary ml-2 font-mono">Acme Brand Identity</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping"></span>
                  <span className="text-[10px] uppercase font-mono text-brand-primary font-semibold">Activity Live</span>
                </div>
              </div>

              {/* Board body inside mock app */}
              <div className="grid grid-cols-3 gap-3">
                {/* Column 1 */}
                <div className="bg-brand-bg/50 p-3 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-text-primary">Todo</span>
                    <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded-full text-brand-text-secondary">2</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-brand-border space-y-2">
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-bg text-brand-primary font-semibold">High</span>
                    <h4 className="text-xs font-bold">Draft logo typography</h4>
                    <div className="flex items-center justify-between pt-1">
                      <div className="w-5 h-5 rounded-full bg-brand-primary text-white text-[9px] flex items-center justify-center font-bold">SJ</div>
                      <span className="text-[9px] text-brand-text-secondary">Jul 12</span>
                    </div>
                  </div>
                </div>

                {/* Column 2 */}
                <div className="bg-brand-bg/50 p-3 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-text-primary">In Progress</span>
                    <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded-full text-brand-text-secondary font-semibold">1</span>
                  </div>
                  <motion.div 
                    animate={{ y: [0, -4, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="bg-white p-3 rounded-lg shadow-sm border border-brand-border space-y-2"
                  >
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 font-semibold">Medium</span>
                    <h4 className="text-xs font-bold">Finalize color palette</h4>
                    <div className="flex items-center justify-between pt-1">
                      <div className="w-5 h-5 rounded-full bg-brand-accent-gold text-white text-[9px] flex items-center justify-center font-bold">MC</div>
                      <span className="text-[9px] text-brand-text-secondary">Jul 08</span>
                    </div>
                  </motion.div>
                </div>

                {/* Column 3 */}
                <div className="bg-brand-bg/50 p-3 rounded-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-brand-text-primary">Done</span>
                    <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded-full text-brand-text-secondary">1</span>
                  </div>
                  <div className="bg-white p-3 rounded-lg shadow-sm border border-brand-border opacity-70 line-through space-y-2">
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold">Low</span>
                    <h4 className="text-xs font-bold">Setup gesture library</h4>
                    <div className="flex items-center justify-between pt-1">
                      <div className="w-5 h-5 rounded-full bg-zinc-400 text-white text-[9px] flex items-center justify-center font-bold">MC</div>
                      <span className="text-[9px] text-brand-text-secondary">Jul 01</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="bg-white py-20 px-6 border-y border-brand-border">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Features Set</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              A comprehensive toolkit for seamless collaboration.
            </h2>
            <p className="text-brand-text-secondary text-sm sm:text-base leading-relaxed">
              Every feature is built with zero clutter, emphasizing rapid execution, deep focus, and clean organization.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border hover:border-brand-primary/30 hover:bg-brand-bg/60 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text-primary">Fluid Kanban Board</h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                Drag and drop cards across columns. Fully custom statuses like Todo, In Progress, Review, and Done keep task lifecycle intuitive.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border hover:border-brand-primary/30 hover:bg-brand-bg/60 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <Users2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text-primary">Workspace Management</h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                Create clean boundaries for different departments or clients. Easily invite members via email with role settings.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border hover:border-brand-primary/30 hover:bg-brand-bg/60 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <FolderGit2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text-primary">Multi-Project Contexts</h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                Establish multiple projects under one workspace. Use individual brand colors, descriptions, and progress percentages to monitor metrics.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border hover:border-brand-primary/30 hover:bg-brand-bg/60 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text-primary">Analytics & Key Metrics</h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                Visual completion stats, active work streams, task priority distributions, and team workload balances aggregated automatically.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border hover:border-brand-primary/30 hover:bg-brand-bg/60 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text-primary">Task Comment Streams</h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                Add feedback, upload resources, or reference design parameters directly inside cards. Built-in timestamp streams.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border hover:border-brand-primary/30 hover:bg-brand-bg/60 transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                <BellRing className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-lg text-brand-text-primary">Real-time Activity Logs</h3>
              <p className="text-brand-text-secondary text-sm leading-relaxed">
                Keep high-level visibility over team shifts. Auto-log drag-and-drop actions, column transitions, and invitations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Showcase Section */}
      <section id="showcase" className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">App Showcase</span>
          <h2 className="font-display text-3xl font-bold tracking-tight">The ultimate focus-first layout.</h2>
          <p className="text-brand-text-secondary text-sm leading-relaxed">
            Beautiful typography, elegant cards, and light, refreshing tones elevate daily productivity.
          </p>
        </div>

        <div className="bg-white p-4 sm:p-8 rounded-3xl border border-brand-border shadow-lg space-y-8 overflow-hidden">
          {/* Mockup header */}
          <div className="flex items-center justify-between border-b border-brand-border pb-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold font-display text-brand-primary flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> CollabFlow Workspace
              </span>
              <span className="text-xs px-2.5 py-1 rounded bg-brand-bg text-brand-primary font-semibold">Acme Studio</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-brand-text-secondary hidden sm:inline">Sarah Jenkins (Owner)</span>
              <div className="w-8 h-8 rounded-full bg-brand-primary text-white flex items-center justify-center text-xs font-bold">SJ</div>
            </div>
          </div>

          {/* Mini Dashboard Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-brand-bg/40 border border-brand-border space-y-1 text-left">
              <span className="text-xs text-brand-text-secondary">Total Tasks</span>
              <p className="text-2xl font-bold font-display text-brand-primary">12</p>
            </div>
            <div className="p-4 rounded-xl bg-brand-bg/40 border border-brand-border space-y-1 text-left">
              <span className="text-xs text-brand-text-secondary">Completion Rate</span>
              <p className="text-2xl font-bold font-display text-brand-primary">78%</p>
            </div>
            <div className="p-4 rounded-xl bg-brand-bg/40 border border-brand-border space-y-1 text-left">
              <span className="text-xs text-brand-text-secondary">Active Members</span>
              <p className="text-2xl font-bold font-display text-brand-primary">5</p>
            </div>
            <div className="p-4 rounded-xl bg-brand-bg/40 border border-brand-border space-y-1 text-left">
              <span className="text-xs text-brand-text-secondary">High Priority</span>
              <p className="text-2xl font-bold font-display text-brand-accent-gold">3</p>
            </div>
          </div>

          {/* Interactive Project List Showcase */}
          <div className="border border-brand-border rounded-xl p-5 space-y-4 bg-brand-bg/10 text-left">
            <h3 className="text-sm font-bold text-brand-text-primary uppercase tracking-wider">Workspace Projects</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-brand-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#40674D" }}></div>
                  <span className="text-xs text-brand-text-secondary">6 Tasks</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm">Brand Guidelines</h4>
                  <p className="text-xs text-brand-text-secondary">Defining modern visuals & icons.</p>
                </div>
                <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-primary h-full rounded-full" style={{ width: "65%" }}></div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-brand-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#D9A35F" }}></div>
                  <span className="text-xs text-brand-text-secondary">4 Tasks</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm">Marketing Launch</h4>
                  <p className="text-xs text-brand-text-secondary">Prepare web assets and copies.</p>
                </div>
                <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-primary h-full rounded-full" style={{ width: "80%" }}></div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-brand-border space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "#3b82f6" }}></div>
                  <span className="text-xs text-brand-text-secondary">2 Tasks</span>
                </div>
                <div>
                  <h4 className="font-bold text-sm">Q3 Financial Planner</h4>
                  <p className="text-xs text-brand-text-secondary">Track growth rates and budgets.</p>
                </div>
                <div className="w-full bg-brand-bg h-2 rounded-full overflow-hidden">
                  <div className="bg-brand-primary h-full rounded-full" style={{ width: "20%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section id="testimonials" className="bg-white py-20 px-6 border-t border-brand-border">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Team Reviews</span>
            <h2 className="font-display text-3xl font-bold tracking-tight">Approved by modern builders.</h2>
            <p className="text-brand-text-secondary text-sm">
              Discover how design-focused teams deliver products using CollabFlow.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border space-y-4">
              <p className="text-brand-text-primary text-sm italic leading-relaxed">
                "The study-system layout is brilliant. It feels extremely calming, unlike Trello or Jira which always feel cluttered and chaotic. Our design sprint flow is finally organized."
              </p>
              <div>
                <h4 className="font-bold text-sm">Arthur Pendelton</h4>
                <p className="text-xs text-brand-text-secondary">Design Lead, Vanta Studio</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border space-y-4">
              <p className="text-brand-text-primary text-sm italic leading-relaxed">
                "Having absolute control over multiple workspaces in under a single-view, simple page flow has saved our team hours of onboarding. The live activity log is superb."
              </p>
              <div>
                <h4 className="font-bold text-sm">Elena Rostova</h4>
                <p className="text-xs text-brand-text-secondary">VP of Product, Apex Inc</p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-bg/40 border border-brand-border space-y-4">
              <p className="text-brand-text-primary text-sm italic leading-relaxed">
                "We use the offline JSON storage fallback for our local container tests, and deployment is instant. Truly handcrafted SaaS with stunning attention to minor spacing."
              </p>
              <div>
                <h4 className="font-bold text-sm">Liam Gallagher</h4>
                <p className="text-xs text-brand-text-secondary">Core Developer, Oasis Web</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Pricing Section */}
      <section id="pricing" className="py-20 px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">Transparent Pricing</span>
          <h2 className="font-display text-3xl font-bold tracking-tight">Simple plans, tailored for you.</h2>
          <p className="text-brand-text-secondary text-sm">
            Start completely free. Upgrade anytime to access premium team extensions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-left">
          {/* Plan 1 */}
          <div className="bg-white p-8 rounded-2xl border border-brand-border shadow-sm space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-brand-bg text-brand-primary uppercase">Starter Pack</span>
              <h3 className="font-display font-bold text-2xl text-brand-text-primary">Free Tier</h3>
              <p className="text-brand-text-secondary text-sm">Perfect for individuals and small micro-teams exploring Kanban Boards.</p>
              <div className="pt-2">
                <span className="text-4xl font-bold">$0</span>
                <span className="text-brand-text-secondary text-xs"> / forever</span>
              </div>
              <ul className="space-y-3 pt-4 text-xs text-brand-text-primary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Up to 3 active projects
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Unlimited boards and tasks
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> 5 workspace collaborators
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Core stats, logs, & notifications
                </li>
              </ul>
            </div>
            <button 
              onClick={onGetStarted}
              className="w-full py-3 bg-brand-bg text-brand-primary border border-brand-primary/20 hover:bg-brand-primary hover:text-white rounded-xl font-medium transition-all text-center"
            >
              Start Free
            </button>
          </div>

          {/* Plan 2 */}
          <div className="bg-white p-8 rounded-2xl border-2 border-brand-primary shadow-md space-y-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-4 right-4 bg-brand-primary text-white text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full">
              Most Popular
            </div>
            <div className="space-y-4">
              <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-brand-accent-gold uppercase">Pro Team</span>
              <h3 className="font-display font-bold text-2xl text-brand-text-primary">Growth Core</h3>
              <p className="text-brand-text-secondary text-sm">For scaling product organizations and design studios needing metrics.</p>
              <div className="pt-2">
                <span className="text-4xl font-bold">$12</span>
                <span className="text-brand-text-secondary text-xs"> / user / month</span>
              </div>
              <ul className="space-y-3 pt-4 text-xs text-brand-text-primary">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Unlimited active projects & workspaces
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Unlimited team members & invites
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Advanced analytics and progress gauges
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Live slack, discord & email alerts
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-primary flex-shrink-0" /> Premium priority workspace support
                </li>
              </ul>
            </div>
            <button 
              onClick={onGetStarted}
              className="w-full py-3 bg-brand-primary text-white rounded-xl font-medium shadow-sm hover:bg-brand-primary-hover transition-all text-center"
            >
              Get Pro Core
            </button>
          </div>
        </div>
      </section>

      {/* 7. CTA Section */}
      <section className="bg-brand-primary text-white py-16 px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Ready to upgrade your workflow?
          </h2>
          <p className="text-brand-primary-container text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Join thousands of designers, developers, and product managers delivering premium projects every single day.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button 
              onClick={onGetStarted}
              className="px-6 py-3.5 bg-white text-brand-primary hover:bg-brand-bg rounded-xl font-medium shadow transition-all flex items-center gap-2 group"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onLiveDemo}
              className="px-6 py-3.5 bg-transparent border border-white/20 hover:border-white/50 rounded-xl font-medium transition-all"
            >
              Explore Live Demo
            </button>
          </div>
        </div>
      </section>

      {/* 8. Footer */}
      <footer className="border-t border-brand-border bg-white py-12 px-6 text-brand-text-secondary text-xs">
        <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2 text-brand-primary">
              <Trello className="w-5 h-5" />
              <span className="font-display font-bold text-lg tracking-tight">CollabFlow</span>
            </div>
            <p className="leading-relaxed">
              A design-forward, robust project management platform. Handmade with absolute precision.
            </p>
          </div>
          <div className="md:col-span-8 flex flex-wrap justify-end gap-x-12 gap-y-6 text-sm">
            <div>
              <h5 className="font-bold text-brand-text-primary text-xs uppercase tracking-wider mb-2">Product</h5>
              <ul className="space-y-1.5 text-xs">
                <li><a href="#features" className="hover:text-brand-primary">Features</a></li>
                <li><a href="#pricing" className="hover:text-brand-primary">Pricing</a></li>
                <li><a href="#showcase" className="hover:text-brand-primary">Showcase</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-brand-text-primary text-xs uppercase tracking-wider mb-2">Legal</h5>
              <ul className="space-y-1.5 text-xs">
                <li><a href="#" className="hover:text-brand-primary">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-brand-primary">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold text-brand-text-primary text-xs uppercase tracking-wider mb-2">Workspace Support</h5>
              <ul className="space-y-1.5 text-xs text-right md:text-left">
                <li><span className="text-brand-text-primary">support@collabflow.io</span></li>
                <li><span>Cloud Run Native Workspace</span></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-brand-border mt-8 pt-6 text-center text-[11px]">
          &copy; {new Date().getFullYear()} CollabFlow Inc. All rights reserved. Designed for study and productivity.
        </div>
      </footer>

    </div>
  );
};
