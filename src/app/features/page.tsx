"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  FileText,
  BarChart3,
  Users,
  Settings,
  Shield,
  Link2,
  CheckCircle2,
  ArrowRight,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
  Mail,
  Phone,
  MapPin,
  Zap,
  Eye,
  Bell,
  Smartphone,
  Globe,
  Lock,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AnimatedSection,
  StaggerWrapper,
  StaggerItem,
  HoverCard,
  AnimatedLink,
} from "@/components/motion";

const features = [
  {
    id: "meeting-scheduling",
    icon: Calendar,
    title: "Meeting Scheduling",
    tagline: "Eliminate double bookings forever",
    description:
      "Flexible meeting scheduling solutions that eliminate double bookings. Choose from automated, semi-automated, or manual scheduling methods with custom calendar notices.",
    benefits: [
      "Automated scheduling with instant confirmations",
      "Semi-automated approval workflows",
      "Custom calendar integration",
      "Real-time availability updates",
    ],
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    id: "forms",
    icon: FileText,
    title: "Forms to Capture Needs",
    tagline: "Tailor-made forms that reflect your brand",
    description:
      "Create customizable meeting requests, RSVPs, and registration forms that seamlessly integrate with your company branding and website.",
    benefits: [
      "Drag-and-drop form builder",
      "Brand customization",
      "Conditional logic",
      "Data export capabilities",
    ],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: "visualize",
    icon: Eye,
    title: "Visualize Meetings",
    tagline: "See your schedule at a glance",
    description:
      "Flexible calendar views by date, time, location, and meeting attendees. Color-coded calendars with capacity blocking for setup and cleanup.",
    benefits: [
      "Multiple calendar views",
      "Color-coded by status",
      "Drag-and-drop rescheduling",
      "Location blocking",
    ],
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    id: "attendee-management",
    icon: Users,
    title: "Attendee Management",
    tagline: "Track and engage every participant",
    description:
      "Let attendees indicate meeting availability windows and receive onsite SMS notifications. Check-in functionality via web or tablet applications.",
    benefits: [
      "Availability windows",
      "On-site check-in app",
      "SMS notifications",
      "Attendee profiles",
    ],
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: "insights",
    icon: BarChart3,
    title: "Powerful Insights",
    tagline: "Unlock actionable data",
    description:
      "Unlock actionable insights using dashboards and instantly shareable real-time reports to boost your event ROI. CRM integration included.",
    benefits: [
      "Real-time dashboards",
      "Custom reports",
      "ROI tracking",
      "CRM integration",
    ],
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: "resources",
    icon: Settings,
    title: "Manage Resources",
    tagline: "Efficiently oversee all assets",
    description:
      "Manage meeting locations through availability management, capacity limits with alert notifications, and drag-and-drop meeting adjustments.",
    benefits: [
      "Location management",
      "Capacity alerts",
      "Staff allocation",
      "Resource optimization",
    ],
    gradient: "from-amber-500 to-orange-500",
  },
  {
    id: "security",
    icon: Shield,
    title: "Security & Compliance",
    tagline: "Enterprise-grade protection",
    description:
      "Ensure compliance for data security and privacy protection by implementing robust measures and adhering to industry standards. ISO 27001 and GDPR compliant.",
    benefits: [
      "ISO 27001 certified",
      "GDPR compliant",
      "Data encryption",
      "Role-based access",
    ],
    gradient: "from-slate-500 to-slate-700",
  },
  {
    id: "integrations",
    icon: Link2,
    title: "Integrations",
    tagline: "Connect your entire stack",
    description:
      "Seamlessly integrate with video conferencing tools, CRM systems, calendars, and more to streamline event operations.",
    benefits: [
      "Zoom & Teams",
      "Salesforce & HubSpot",
      "Google & Outlook",
      "SSO providers",
    ],
    gradient: "from-violet-500 to-purple-500",
  },
];

export default function FeaturesPage() {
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
                className="text-primary font-medium"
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
              <AnimatedLink
                href="/demo"
                className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary-light text-white rounded-full font-medium"
              >
                Request Demo
              </AnimatedLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
          >
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              All-in-One Platform
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Powerful Features for{" "}
            <span className="gradient-text">Modern Events</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted max-w-2xl mx-auto"
          >
            Everything you need to manage meetings at trade shows and
            conferences. From scheduling to analytics, we&apos;ve got you covered.
          </motion.p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <StaggerWrapper className="space-y-24">
            {features.map((feature, index) => (
              <StaggerItem key={feature.id}>
                <div
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? "lg:flex-row-reverse" : ""
                  }`}
                >
                  <motion.div
                    className={index % 2 === 1 ? "lg:order-2" : ""}
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    viewport={{ once: true }}
                  >
                    <div
                      className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
                    >
                      <feature.icon className="w-7 h-7 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold mb-2">{feature.title}</h2>
                    <p className="text-lg text-primary mb-4">{feature.tagline}</p>
                    <p className="text-muted mb-6">{feature.description}</p>
                    <ul className="space-y-3">
                      {feature.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-center gap-3">
                          <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div
                    className={`${index % 2 === 1 ? "lg:order-1" : ""}`}
                    whileInView={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                    viewport={{ once: true }}
                  >
                    <div
                      className={`relative p-8 rounded-2xl bg-gradient-to-br ${feature.gradient} bg-opacity-10`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl" />
                      <div className="relative bg-card rounded-xl p-6 shadow-2xl border border-border">
                        <div className="flex items-center gap-3 mb-4">
                          <div
                            className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.gradient} flex items-center justify-center`}
                          >
                            <feature.icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold">{feature.title}</p>
                            <p className="text-xs text-muted">ePlannerPro</p>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {feature.benefits.slice(0, 3).map((benefit, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-2 p-2 rounded-lg bg-background"
                            >
                              <div
                                className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.gradient}`}
                              />
                              <span className="text-sm">{benefit}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="relative p-12 rounded-3xl bg-gradient-to-r from-primary to-accent overflow-hidden text-center">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
              </div>
              <div className="relative z-10 text-white">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  Ready to See It in Action?
                </h2>
                <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                  Schedule a personalized demo and see how ePlannerPro can transform
                  your event management.
                </p>
                <AnimatedLink
                  href="/demo"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg shadow-xl"
                >
                  Request Demo
                  <ArrowRight className="w-5 h-5" />
                </AnimatedLink>
              </div>
            </div>
          </AnimatedSection>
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
            <div className="flex items-center gap-4">
              <Image
                src="/iso27001.png"
                alt="ISO 27001"
                width={40}
                height={40}
                className="h-8 w-auto opacity-70"
              />
              <Image
                src="/gdpr.png"
                alt="GDPR"
                width={40}
                height={50}
                className="h-8 w-auto opacity-70"
              />
            </div>
            <p className="text-sm text-muted">
              &copy; {new Date().getFullYear()} ePlannerPro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
