"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Users,
  Zap,
  Shield,
  ArrowRight,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AnimatedSection,
  StaggerWrapper,
  StaggerItem,
  AnimatedLink,
} from "@/components/motion";

const benefits = [
  {
    icon: Clock,
    title: "Save 70% Time",
    description: "Automate scheduling and eliminate spreadsheet chaos",
  },
  {
    icon: Users,
    title: "Manage Attendees",
    description: "Track check-ins and communicate seamlessly",
  },
  {
    icon: Zap,
    title: "Real-time Insights",
    description: "Dashboards and reports to measure ROI",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "ISO 27001 certified, GDPR compliant",
  },
];

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.png"
                alt="ePlannerPro"
                width={180}
                height={50}
                className="h-10 w-auto"
              />
            </Link>
            <div className="hidden md:flex items-center gap-8">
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
            </div>
            <div className="flex items-center gap-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Form */}
            <AnimatedSection>
              <div className="bg-card rounded-2xl border border-border p-8 shadow-xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">Request a Demo</h1>
                    <p className="text-sm text-muted">
                      See ePlannerPro in action
                    </p>
                  </div>
                </div>

                <form className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                      placeholder="john@company.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Company *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                      placeholder="Company Name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Job Title
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                      placeholder="Event Manager"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      How many events do you manage per year?
                    </label>
                    <select className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors">
                      <option value="">Select...</option>
                      <option value="1-5">1-5 events</option>
                      <option value="6-15">6-15 events</option>
                      <option value="16-30">16-30 events</option>
                      <option value="30+">30+ events</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Tell us about your needs
                    </label>
                    <textarea
                      rows={3}
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border focus:border-primary focus:outline-none transition-colors resize-none"
                      placeholder="What challenges are you looking to solve?"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold text-lg"
                  >
                    Request Demo
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>

                  <p className="text-xs text-muted text-center">
                    By submitting, you agree to our{" "}
                    <a
                      href="https://eplannerpro.com/en-us/eplannerpro-technologies-inc.-privacy-policy?hsLang=en"
                      className="text-primary hover:underline"
                    >
                      Privacy Policy
                    </a>
                  </p>
                </form>
              </div>
            </AnimatedSection>

            {/* Right - Benefits */}
            <div className="space-y-8">
              <AnimatedSection delay={0.1}>
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  See How <span className="gradient-text">ePlannerPro</span> Can
                  Transform Your Events
                </h2>
                <p className="text-lg text-muted">
                  Schedule a personalized demo with our team and discover how
                  leading event professionals save 70% of their time.
                </p>
              </AnimatedSection>

              <StaggerWrapper className="space-y-4">
                {benefits.map((benefit) => (
                  <StaggerItem key={benefit.title}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="flex items-start gap-4 p-4 rounded-xl bg-card border border-border"
                    >
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <benefit.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{benefit.title}</h3>
                        <p className="text-sm text-muted">
                          {benefit.description}
                        </p>
                      </div>
                    </motion.div>
                  </StaggerItem>
                ))}
              </StaggerWrapper>

              <AnimatedSection delay={0.3}>
                <div className="p-6 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                  <div className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">
                        &ldquo;ePlannerPro saves us 70% of the time we used to spend
                        by using spreadsheets.&rdquo;
                      </p>
                      <p className="text-sm text-muted">
                        — Enterprise Event Planner, Fortune 500 Company
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              <div className="flex items-center gap-4">
                <Image
                  src="/iso27001.png"
                  alt="ISO 27001"
                  width={50}
                  height={50}
                  className="h-10 w-auto opacity-70"
                />
                <Image
                  src="/gdpr.png"
                  alt="GDPR"
                  width={50}
                  height={60}
                  className="h-10 w-auto opacity-70"
                />
                <span className="text-sm text-muted">
                  Enterprise-grade security
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link href="/">
              <Image
                src="/logo.png"
                alt="ePlannerPro"
                width={150}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} ePlannerPro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
