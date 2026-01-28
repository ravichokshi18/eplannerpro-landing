"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Lightbulb,
  Heart,
  Users,
  Globe,
  Award,
  Calendar,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  AnimatedSection,
  StaggerWrapper,
  StaggerItem,
  AnimatedLink,
} from "@/components/motion";

const team = [
  { name: "Mihir Patel", role: "Founder & CEO" },
  { name: "Sunil Shridharini", role: "Product Manager" },
  { name: "Nicola Bradburn Fuller", role: "Operations & Marketing" },
  { name: "Kethny Nelson", role: "Customer Success Manager" },
  { name: "Megan Griffin", role: "Customer Success Specialist" },
  { name: "Hardik Parekh", role: "Support Team Manager" },
  { name: "Rashi Soni", role: "Customer Success Specialist" },
  { name: "Mansi Patel", role: "Customer Success Specialist" },
];

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Continuously leveraging technology to streamline meeting management and deliver cutting-edge solutions.",
    gradient: "from-amber-500 to-orange-500",
  },
  {
    icon: Award,
    title: "Dependability",
    description:
      "Committed to delivering successful experiences promptly and efficiently, every single time.",
    gradient: "from-blue-500 to-indigo-500",
  },
  {
    icon: Heart,
    title: "Service",
    description:
      "Personalizing each customer's needs rather than applying one-size-fits-all solutions.",
    gradient: "from-pink-500 to-rose-500",
  },
];

const stats = [
  { value: "2010", label: "Founded" },
  { value: "3", label: "Global Offices" },
  { value: "1000+", label: "Events Powered" },
  { value: "70%", label: "Time Saved" },
];

export default function AboutPage() {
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
              <Link href="/about" className="text-primary font-medium">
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
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6"
          >
            Empowering Events{" "}
            <span className="gradient-text">Since 2010</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted max-w-2xl mx-auto mb-8"
          >
            Driving technological innovation to help brands achieve measurable
            success and maximize their event ROI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-6 text-sm text-muted"
          >
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span>Atlanta, GA</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span>Europe</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              <span>India</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <StaggerWrapper className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <StaggerItem key={stat.label}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 rounded-2xl bg-card border border-border"
                >
                  <p className="text-4xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-muted mt-2">{stat.label}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl text-muted leading-relaxed">
              &ldquo;Enabling event professionals to streamline meeting management at
              tradeshows and conferences, empowering business professionals to meet
              and build authentic relationships leveraging the power of technology
              and innovation.&rdquo;
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
          </AnimatedSection>

          <StaggerWrapper className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="relative p-8 rounded-2xl bg-card border border-border h-full group"
                >
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${value.gradient} opacity-10 rounded-bl-full transition-opacity group-hover:opacity-20`}
                  />
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6`}
                  >
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                  <p className="text-muted">{value.description}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerWrapper>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-card">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Meet Our <span className="gradient-text">Team</span>
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Passionate professionals dedicated to transforming event management
            </p>
          </AnimatedSection>

          <StaggerWrapper className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <StaggerItem key={member.name}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="text-center p-6 rounded-xl bg-card border border-border"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold">{member.name}</h3>
                  <p className="text-sm text-muted">{member.role}</p>
                </motion.div>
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
                  Let&apos;s Work Together
                </h2>
                <p className="text-lg text-white/80 mb-8 max-w-xl mx-auto">
                  Join hundreds of event professionals who trust ePlannerPro
                </p>
                <AnimatedLink
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-full font-semibold text-lg shadow-xl"
                >
                  Get in Touch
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
