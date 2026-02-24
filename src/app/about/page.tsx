"use client";

import { motion } from "framer-motion";
import {
  Shield,
  Eye,
  Zap,
  Users,
  TrendingUp,
  Megaphone,
  Cog,
  Award,
  Building,
  Target,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionLabel, SectionHeading, SectionSubheading } from "@/components/ui/heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Divider } from "@/components/ui/divider";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const principals = [
  {
    name: "John Huxtable",
    title: "Principal",
    experience: "30 years",
    photo: null, // Placeholder — replace with real photo path
    expertise: [
      "Marketing & TV Advertising",
      "Sales & Sales Management",
      "Business Brokerage",
      "Team Building & Leadership",
      "Home Improvement Industry",
    ],
    // TODO: Replace with John's real bio when available
    bio: "With three decades of entrepreneurial experience spanning marketing, television advertising, sales management, and business brokerage, John brings a rare combination of operational depth and deal-making expertise. He\u2019s built companies from the ground up, managed large sales organizations, and navigated the full lifecycle of business ownership \u2014 including a successful exit. His background gives Hedgestone clients a practical, execution-oriented advisor who understands what it takes to grow, when it\u2019s time to sell, and how to get the most value out of both.",
    icons: [Megaphone, TrendingUp, Users],
  },
  {
    name: "Alex Keyles",
    title: "Principal",
    experience: "13 years",
    photo: null,
    expertise: [
      "Sales & Revenue Growth",
      "Digital Marketing",
      "Operations & Technology",
      "Business Exits",
    ],
    bio: "Alex started knocking on doors at 18 for his brother John\u2019s home improvement company. He took the opportunity seriously \u2014 studying sales technique, shadowing rigorously, and working his way from canvasser to in-home sales rep to partner by his early twenties. When the business needed a reset, Alex and John made the strategic call to narrow their focus from full-service remodeling to bathroom-only \u2014 a decision that took the company from $800K in its first year to over $15 million by 2024. Alex spearheaded sales, marketing, and technology throughout that growth. In 2025, the business was acquired by a larger home improvement company expanding into New York, and Alex and John exited on terms that exceeded their own valuation \u2014 while maintaining ownership stakes. That experience \u2014 building from scratch, scaling through systems, and closing a real exit \u2014 is what Alex brings to every Hedgestone client.",
    icons: [Target, Cog, TrendingUp],
  },
  {
    name: "Thomas Huxtable",
    title: "Principal",
    experience: "8 years",
    photo: null,
    expertise: [
      "Sales Leadership",
      "Team Building & Recruiting",
      "Operations",
      "Business Development",
    ],
    bio: "Thomas earned his start the way most operators do \u2014 by showing up when it mattered. At 14, he stepped in last-minute to work a booth at a home show for the family\u2019s bathroom remodeling business, and never looked back. From there he worked nights and weekends in the call center, managed the warehouse while attending school full-time, and even stepped onto job sites mid-install when the team was short-handed. After graduating, Thomas moved into sales and brought a level of energy that lifted the entire team. When the company was acquired through a strategic partnership, he was the first rep asked to become a sales trainer \u2014 a role where he helped new reps build the same skills and confidence that had driven his own success. Thomas understands what it takes to build teams that perform, and at Hedgestone he brings that people-first, execution-driven mindset to every engagement.",
    icons: [Users, Award, TrendingUp],
  },
];

const values = [
  {
    icon: Shield,
    title: "Discretion",
    description:
      "Every engagement is confidential by default. We protect your identity, your business details, and your intentions until you decide otherwise.",
  },
  {
    icon: Eye,
    title: "Clarity",
    description:
      "No jargon, no inflated projections. We provide clear, honest assessments based on real data — even when the truth isn't what you want to hear.",
  },
  {
    icon: Zap,
    title: "Execution",
    description:
      "Strategy without execution is a hobby. We're in the work with you — managing processes, coordinating parties, and driving outcomes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        label="About"
        heading="Operators Advising Operators"
        subheading="Hedgestone was founded by entrepreneurs who've built, scaled, and sold businesses. We advise from experience — not theory."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
      />

      <Divider />

      {/* Brand Story */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="max-w-3xl">
            <SectionLabel className="mb-4">Our Story</SectionLabel>
            <SectionHeading className="mb-6">
              Built From the Inside Out
            </SectionHeading>
            <div className="space-y-4 text-text-secondary leading-relaxed">
              <motion.p variants={fadeInUp}>
                Hedgestone Business Advisors wasn&apos;t born in a boardroom. It
                was built by operators who grew a business from $800K to over
                $15 million, navigated a successful acquisition, and walked
                through every phase of ownership — from the first door knock
                to the final close.
              </motion.p>
              <motion.p variants={fadeInUp}>
                That experience taught us something most advisors never learn
                firsthand: what it actually feels like to build something, to
                carry a team on your back, and to sit across the table when
                it&apos;s time to make a deal. We&apos;ve managed the sales
                floors, run the warehouses, fixed the marketing, and signed
                the papers.
              </motion.p>
              <motion.p variants={fadeInUp}>
                With 51+ years of combined experience across sales, marketing,
                operations, and brokerage, we advise from a place most
                consultants can&apos;t reach — real operational knowledge. Our
                valuations are grounded in how businesses actually run, not
                how they look on a spreadsheet. Our exit strategies account for
                the human side of selling. And our growth advisory is built on
                tactics we&apos;ve used ourselves.
              </motion.p>
              <motion.p variants={fadeInUp}>
                We work with a select number of clients at any given time. This
                isn&apos;t a volume business — it&apos;s a trust business. Every
                engagement gets our full attention, our direct involvement, and
                our commitment to a result that reflects the value you&apos;ve
                built.
              </motion.p>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* Principals */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Our Principals</SectionLabel>
            <SectionHeading className="mb-4">
              The People Behind Hedgestone
            </SectionHeading>
            <SectionSubheading>
              51+ years combined entrepreneurial experience across sales,
              marketing, operations, and brokerage.
            </SectionSubheading>
          </motion.div>

          <div className="space-y-8">
            {principals.map((person) => (
              <motion.div key={person.name} variants={fadeInUp}>
                <Card variant="hover" padding="lg">
                  <div className="flex flex-col lg:flex-row gap-8">
                    {/* Photo placeholder */}
                    <div className="shrink-0">
                      <div className="h-48 w-48 rounded-xl bg-gradient-to-br from-bg-muted to-bg-surface border border-border-default flex items-center justify-center mx-auto lg:mx-0">
                        {/* Replace with next/image when photos available */}
                        <div className="text-center">
                          <Building className="h-10 w-10 text-text-muted mx-auto mb-2" />
                          <span className="text-xs text-text-muted">Photo</span>
                        </div>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <h3 className="text-xl font-display font-bold text-text-primary">
                          {person.name}
                        </h3>
                        <Badge variant="default">{person.title}</Badge>
                        <Badge variant="gold">{person.experience}</Badge>
                      </div>

                      <p className="text-text-secondary leading-relaxed mb-4">
                        {person.bio}
                      </p>

                      <CardContent className="mt-0">
                        <div className="flex flex-wrap gap-2">
                          {person.expertise.map((skill) => (
                            <Badge key={skill} variant="outline">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* Values */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Our Values</SectionLabel>
            <SectionHeading className="mb-4">
              What Guides Every Engagement
            </SectionHeading>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div key={value.title} variants={fadeInUp}>
                  <Card variant="default" padding="lg" className="h-full text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-subtle border border-emerald-dark/30 mx-auto mb-5">
                      <Icon className="h-6 w-6 text-emerald-light" />
                    </div>
                    <h3 className="text-lg font-display font-semibold text-text-primary mb-3">
                      {value.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {value.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* Trust Strip */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          className="text-center"
        >
          <p className="text-lg text-text-secondary font-display italic">
            &ldquo;Confidential. Discreet. Operator-led.&rdquo;
          </p>
          <p className="mt-2 text-sm text-text-muted">
            Every client. Every engagement. Every time.
          </p>
        </motion.div>
      </Section>
    </>
  );
}
