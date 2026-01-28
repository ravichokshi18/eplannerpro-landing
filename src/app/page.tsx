"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Users,
  BarChart3,
  Shield,
  Zap,
  CheckCircle2,
  ArrowRight,
  Clock,
  AlertTriangle,
  Database,
  Link2,
  FileText,
  Settings,
  Lock,
  Globe,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AnimatedSection,
  StaggerWrapper,
  StaggerItem,
  FloatingElement,
  HoverCard,
  AnimatedLink,
  PulsingDot,
  AnimatedArrow,
} from "@/components/motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-0 -right-1/4 w-1/2 h-1/2 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 25, repeat: Infinity, delay: 5 }}
          className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-accent/20 to-primary/20 rounded-full blur-3xl"
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.a
              href="/"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center"
            >
              <Image
                src="/logo.png"
                alt="ePlannerPro"
                width={180}
                height={50}
                className="h-10 w-auto"
                priority
              />
            </motion.a>

            {/* Nav Links */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="hidden md:flex items-center gap-8"
            >
              <Link
                href="/features"
                className="text-muted hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="/about"
                className="text-muted hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-muted hover:text-foreground transition-colors"
              >
                Contact
              </Link>
            </motion.div>

            {/* Right Side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4"
            >
              <ThemeToggle />
              <Link
                href="/demo"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary-light text-white rounded-full font-medium shadow-lg shadow-primary/25 hover:scale-105 transition-transform"
              >
                Request Demo
                <AnimatedArrow />
              </Link>
            </motion.div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20"
              >
                <PulsingDot />
                <span className="text-sm font-medium text-primary">
                  Trusted by Enterprise Event Planners
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1]"
              >
                Stress Less.
                <br />
                <span className="gradient-text">Schedule Smarter.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted max-w-xl leading-relaxed"
              >
                Stop juggling spreadsheets and email chaos. ePlannerPro is the
                comprehensive platform that streamlines meeting management at
                trade shows and conferences.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <AnimatedLink
                  href="/demo"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-full font-semibold text-lg shadow-xl shadow-primary/30"
                >
                  Request Demo
                  <ArrowRight className="w-5 h-5" />
                </AnimatedLink>
                <AnimatedLink
                  href="#features"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-card border border-border rounded-full font-semibold text-lg hover:border-primary/50 transition-colors"
                >
                  See Features
                </AnimatedLink>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap gap-6 pt-4"
              >
                {[
                  "ISO 27001 Certified",
                  "GDPR Compliant",
                  "Enterprise Ready",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-2 text-sm text-muted"
                  >
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                    {item}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Dashboard Mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative hidden lg:block"
            >
              {/* Browser Frame */}
              <div className="relative bg-card rounded-2xl shadow-2xl border border-border overflow-hidden">
                {/* Browser Chrome */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="px-4 py-1 rounded-md bg-background text-xs text-muted">
                      app.eplannerpro.com/dashboard
                    </div>
                  </div>
                </div>

                {/* Dashboard Content */}
                <div className="p-4 space-y-3">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-sm">CES 2025 - Day 2</h3>
                      <p className="text-xs text-muted">8 meetings today</p>
                    </div>
                    <div className="px-2 py-0.5 rounded-full bg-green-500/10 text-green-600 text-xs font-medium flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                      Live
                    </div>
                  </div>

                  {/* Calendar Grid with Locations */}
                  <div className="bg-background rounded-lg border border-border overflow-hidden">
                    {/* Location Headers */}
                    <div className="grid grid-cols-[50px_1fr_1fr_1fr_1fr] border-b border-border bg-muted/30">
                      <div className="p-2 text-[10px] font-medium text-muted" />
                      <div className="p-2 text-[10px] font-medium text-center border-l border-border">Room A</div>
                      <div className="p-2 text-[10px] font-medium text-center border-l border-border">Room B</div>
                      <div className="p-2 text-[10px] font-medium text-center border-l border-border">Booth 12</div>
                      <div className="p-2 text-[10px] font-medium text-center border-l border-border">Lounge</div>
                    </div>

                    {/* Time Rows with Meetings */}
                    {[
                      { time: "9:00", meetings: [
                        { name: "Acme Corp", status: "checked-in" },
                        null,
                        { name: "StartupX", status: "scheduled" },
                        null
                      ]},
                      { time: "10:00", meetings: [
                        null,
                        { name: "TechGiant", status: "checked-in" },
                        null,
                        { name: "Innovate", status: "scheduled" }
                      ]},
                      { time: "11:00", meetings: [
                        { name: "GlobalTech", status: "scheduled" },
                        null,
                        { name: "DataCo", status: "checked-in" },
                        null
                      ]},
                      { time: "12:00", meetings: [
                        null,
                        { name: "CloudSys", status: "scheduled" },
                        null,
                        { name: "AI Labs", status: "scheduled" }
                      ]},
                    ].map((row, rowIdx) => (
                      <div key={row.time} className={`grid grid-cols-[50px_1fr_1fr_1fr_1fr] ${rowIdx < 3 ? 'border-b border-border' : ''}`}>
                        <div className="p-2 text-[10px] text-muted flex items-center">{row.time}</div>
                        {row.meetings.map((meeting, colIdx) => (
                          <div key={colIdx} className="p-1 border-l border-border min-h-[44px] flex items-center justify-center">
                            {meeting && (
                              <div className={`w-full px-1.5 py-1 rounded text-[9px] font-medium truncate ${
                                meeting.status === 'checked-in'
                                  ? 'bg-green-500/15 text-green-700 dark:text-green-400 border border-green-500/30'
                                  : 'bg-primary/10 text-primary border border-primary/30'
                              }`}>
                                <div className="truncate">{meeting.name}</div>
                                <div className={`text-[8px] ${meeting.status === 'checked-in' ? 'text-green-600 dark:text-green-500' : 'text-primary/70'}`}>
                                  {meeting.status === 'checked-in' ? '✓ Checked In' : 'Scheduled'}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20 text-center">
                      <p className="text-lg font-bold text-green-600">4</p>
                      <p className="text-[9px] text-green-600/80">Checked In</p>
                    </div>
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 text-center">
                      <p className="text-lg font-bold text-primary">4</p>
                      <p className="text-[9px] text-primary/80">Scheduled</p>
                    </div>
                    <div className="p-2 rounded-lg bg-muted/30 border border-border text-center">
                      <p className="text-lg font-bold">12</p>
                      <p className="text-[9px] text-muted">Total</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <FloatingElement
                delay={0}
                className="absolute -top-4 -right-4 p-4 rounded-xl bg-card border border-border shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Zap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">70%</p>
                    <p className="text-xs text-muted">Time Saved</p>
                  </div>
                </div>
              </FloatingElement>

              <FloatingElement
                delay={1}
                className="absolute -bottom-4 -left-4 p-4 rounded-xl bg-card border border-border shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-primary flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">0</p>
                    <p className="text-xs text-muted">Double Bookings</p>
                  </div>
                </div>
              </FloatingElement>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-accent">
        <div className="max-w-7xl mx-auto">
          <StaggerWrapper className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "70%", label: "Time Saved" },
              { value: "1000+", label: "Events Managed" },
              { value: "50K+", label: "Meetings Scheduled" },
              { value: "99.9%", label: "Uptime" },
            ].map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center text-white"
                >
                  <p className="text-4xl sm:text-5xl font-bold">{stat.value}</p>
                  <p className="text-white/80 mt-2">{stat.label}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The Problem with <span className="gradient-text">Traditional Planning</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Event planners waste countless hours on manual processes that lead
              to errors, missed connections, and frustrated stakeholders.
            </p>
          </AnimatedSection>

          <StaggerWrapper className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Clock,
                title: "Time Drain",
                description:
                  "Hours lost to spreadsheet management, email back-and-forth, and manual calendar updates.",
                color: "from-red-500 to-orange-500",
              },
              {
                icon: AlertTriangle,
                title: "Scheduling Conflicts",
                description:
                  "Double-bookings of rooms, resources, and personnel lead to embarrassing situations.",
                color: "from-yellow-500 to-red-500",
              },
              {
                icon: Database,
                title: "Scattered Information",
                description:
                  "Critical data spread across spreadsheets, emails, and multiple platforms.",
                color: "from-purple-500 to-pink-500",
              },
            ].map((problem) => (
              <StaggerItem key={problem.title}>
                <HoverCard className="h-full">
                  <div className="relative p-8 rounded-2xl bg-card border border-border h-full group">
                    {/* Gradient accent */}
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${problem.color} opacity-10 rounded-bl-full transition-opacity group-hover:opacity-20`}
                    />
                    <motion.div
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${problem.color} flex items-center justify-center mb-6`}
                    >
                      <problem.icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-3">
                      {problem.title}
                    </h3>
                    <p className="text-muted">{problem.description}</p>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* Solution/Features Section */}
      <section
        id="features"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card"
      >
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              One Platform. <span className="gradient-text">Complete Control.</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              ePlannerPro handles meeting scheduling management and notifications
              so all information exists in one centralized location.
            </p>
          </AnimatedSection>

          <StaggerWrapper className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Calendar,
                title: "Meeting Scheduling",
                description: "Auto-schedule with instant notifications and calendar updates",
              },
              {
                icon: FileText,
                title: "Forms & Capture",
                description: "Custom forms to capture attendee needs and preferences",
              },
              {
                icon: BarChart3,
                title: "Visualize Meetings",
                description: "Interactive dashboards and calendar views",
              },
              {
                icon: Users,
                title: "Attendee Management",
                description: "Track and manage all participants in one place",
              },
              {
                icon: BarChart3,
                title: "Powerful Insights",
                description: "Analytics and reports to measure event success",
              },
              {
                icon: Settings,
                title: "Manage Resources",
                description: "Rooms, equipment, and staff allocation made easy",
              },
              {
                icon: Shield,
                title: "Security & Compliance",
                description: "ISO 27001 certified, GDPR compliant platform",
              },
              {
                icon: Link2,
                title: "Integrations",
                description: "Connect with Teams, Zoom, CRM, and SSO providers",
              },
            ].map((feature) => (
              <StaggerItem key={feature.title}>
                <HoverCard className="h-full">
                  <div className="p-6 rounded-xl bg-card border border-border h-full group hover:border-primary/50 transition-colors">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-accent/20 transition-colors"
                    >
                      <feature.icon className="w-6 h-6 text-primary" />
                    </motion.div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted">{feature.description}</p>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Get up and running in four simple steps
            </p>
          </AnimatedSection>

          <div className="relative">
            {/* Connecting Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute top-16 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary hidden lg:block origin-left"
            />

            <StaggerWrapper className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  step: "01",
                  title: "Set Up Event",
                  description: "Enter your event details and configure settings",
                  gradient: "from-primary to-primary-light",
                },
                {
                  step: "02",
                  title: "Manage Resources",
                  description: "Add meeting spaces, attendees, and staff members",
                  gradient: "from-primary-light to-accent",
                },
                {
                  step: "03",
                  title: "Schedule Meetings",
                  description: "Create meetings and send reception invitations",
                  gradient: "from-accent to-accent-light",
                },
                {
                  step: "04",
                  title: "Analyze & Export",
                  description: "Pull reports and integrate results into your CRM",
                  gradient: "from-accent-light to-primary",
                },
              ].map((item) => (
                <StaggerItem key={item.step}>
                  <div className="relative text-center">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6, type: "spring" }}
                      className={`w-20 h-20 rounded-full bg-gradient-to-br ${item.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    >
                      <span className="text-2xl font-bold text-white">
                        {item.step}
                      </span>
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted">{item.description}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerWrapper>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section
        id="testimonials"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background"
      >
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Trusted by <span className="gradient-text">Event Professionals</span>
            </h2>
          </AnimatedSection>

          <StaggerWrapper className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "ePlannerPro saves us 70% of the time we used to spend by using spreadsheets.",
                author: "Enterprise Event Planner",
                role: "Fortune 500 Company",
              },
              {
                quote:
                  "When we canceled our onsite trade show presence and decided to go virtual, ePlannerPro quickly converted all scheduled meetings to virtual with a click of a button.",
                author: "Enterprise Event Planner",
                role: "Global Tech Company",
              },
              {
                quote:
                  "Since ePlannerPro integrates so easily with Microsoft Teams, Zoom and others, it gives us flexibility to work with different clients.",
                author: "Agency Event Planner",
                role: "Leading Event Agency",
              },
            ].map((testimonial, index) => (
              <StaggerItem key={index}>
                <HoverCard className="h-full">
                  <div className="relative p-8 rounded-2xl bg-card border border-border h-full">
                    {/* Quote mark */}
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0.5 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      className="absolute -top-4 left-6 text-6xl font-serif text-primary/20"
                    >
                      &ldquo;
                    </motion.div>
                    <p className="text-lg mb-6 relative z-10">
                      {testimonial.quote}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent" />
                      <div>
                        <p className="font-semibold">{testimonial.author}</p>
                        <p className="text-sm text-muted">{testimonial.role}</p>
                      </div>
                    </div>
                  </div>
                </HoverCard>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* Trust & Security Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Enterprise-Grade <span className="gradient-text">Security</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Your data is protected with industry-leading security standards
            </p>
          </AnimatedSection>

          <StaggerWrapper className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "ISO 27001",
                description: "Certified information security",
              },
              {
                icon: Lock,
                title: "GDPR Compliant",
                description: "Full data protection compliance",
              },
              {
                icon: Globe,
                title: "99.9% Uptime",
                description: "Reliable global infrastructure",
              },
              {
                icon: Database,
                title: "Data Encryption",
                description: "End-to-end encryption at rest",
              },
            ].map((item) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="text-center p-6 rounded-xl bg-card border border-border"
                >
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-4"
                  >
                    <item.icon className="w-8 h-8 text-primary" />
                  </motion.div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-muted">{item.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="demo"
        className="py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="relative p-12 rounded-3xl bg-gradient-to-r from-primary to-accent overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              </div>

              <div className="relative z-10 text-center text-white">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Ready to Transform Your Events?
                </h2>
                <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                  Join hundreds of event professionals who save 70% of their time
                  with ePlannerPro.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <AnimatedLink
                    href="#"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg shadow-xl"
                  >
                    Request Demo
                    <ArrowRight className="w-5 h-5" />
                  </AnimatedLink>
                  <AnimatedLink
                    href="#"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/30 rounded-full font-semibold text-lg backdrop-blur-sm"
                  >
                    Let&apos;s Chat
                  </AnimatedLink>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card border-y border-border">
        <div className="max-w-2xl mx-auto text-center">
          <AnimatedSection>
            <h3 className="text-2xl font-bold mb-2">Stay in the Loop</h3>
            <p className="text-muted mb-6">
              Join our email list and elevate your skills as an event planning pro!
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-full bg-background border border-border focus:border-primary focus:outline-none transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-full font-medium"
              >
                Subscribe
              </motion.button>
            </form>
          </AnimatedSection>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <a href="/" className="inline-block mb-4">
                <Image
                  src="/logo.png"
                  alt="ePlannerPro"
                  width={180}
                  height={50}
                  className="h-10 w-auto"
                />
              </a>
              <p className="text-muted mb-6 max-w-sm">
                Comprehensive meeting management for trade shows and conferences.
                Stop juggling, start connecting.
              </p>
              <div className="flex gap-4 mb-6">
                {[
                  { icon: Linkedin, href: "https://www.linkedin.com/company/eplannerpro/" },
                  { icon: Twitter, href: "https://www.twitter.com/eplannerpro" },
                  { icon: Instagram, href: "https://www.instagram.com/eplannerpro" },
                  { icon: Facebook, href: "https://www.facebook.com/eplannerpro" },
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary/50 transition-colors"
                  >
                    <social.icon className="w-5 h-5 text-muted" />
                  </motion.a>
                ))}
              </div>
              {/* Certification Badges */}
              <div className="flex items-center gap-4">
                <Image
                  src="/iso27001.png"
                  alt="ISO 27001 Certified"
                  width={60}
                  height={60}
                  className="h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
                />
                <Image
                  src="/gdpr.png"
                  alt="GDPR Compliant"
                  width={60}
                  height={80}
                  className="h-12 w-auto opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
            </div>

            {/* Product */}
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-muted">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Overview
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Request a Demo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    App Store
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-muted">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-muted">
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Atlanta, GA 30305</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">+1 678-889-5455</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">hello@eplannerpro.com</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom */}
          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} ePlannerPro. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm text-muted">
              <a href="https://eplannerpro.com/en-us/eplannerpro-technologies-inc.-privacy-policy?hsLang=en" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="https://eplannerpro.com/eplannerpro-technologies-inc.-termsandconditions?hsLang=en" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                Terms & Conditions
              </a>
              <a href="https://eplannerpro.com/legal/cookies-policy?hsLang=en" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                Cookies Policy
              </a>
              <a href="https://eplannerpro.com/legal/dpa?hsLang=en" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors">
                DPA
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
