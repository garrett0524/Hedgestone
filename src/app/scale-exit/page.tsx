"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  TrendingUp,
  Target,
  Megaphone,
  Cog,
  Brain,
  BarChart3,
  ArrowRight,
  Clock,
  CheckCircle,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionLabel, SectionHeading, SectionSubheading } from "@/components/ui/heading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { IntakeForm } from "@/components/forms/intake-form";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const growthAreas = [
  {
    icon: Megaphone,
    title: "Sales & Marketing Systems",
    description:
      "Build repeatable revenue engines — lead generation, pipeline management, conversion optimization, and team training.",
  },
  {
    icon: Cog,
    title: "Operations & Process",
    description:
      "Systematize your business so it runs without you. SOPs, workflows, KPIs, and team structure that scale.",
  },
  {
    icon: Brain,
    title: "AI & Technology Adoption",
    description:
      "Practical AI implementation that reduces costs and increases capacity — no buzzwords, just results.",
  },
  {
    icon: BarChart3,
    title: "Financial Optimization",
    description:
      "Clean up your books, identify add-backs, improve margins, and present your business at its real value.",
  },
  {
    icon: Target,
    title: "Strategic Positioning",
    description:
      "Sharpen your market positioning, competitive advantages, and brand narrative to attract premium buyers.",
  },
  {
    icon: TrendingUp,
    title: "Revenue Growth",
    description:
      "Direct strategies to grow top-line revenue through new channels, partnerships, and market expansion.",
  },
];

const assessmentSteps = [
  {
    phase: "Week 1–2",
    title: "Discovery & Diagnostic",
    items: [
      "Financial deep-dive and valuation baseline",
      "Operations and team assessment",
      "Sales and marketing audit",
      "Technology and process review",
    ],
  },
  {
    phase: "Week 3–4",
    title: "Strategy & Prioritization",
    items: [
      "Identify highest-impact growth levers",
      "Build a 12-month value creation roadmap",
      "Define KPIs and milestones",
      "Resource and budget planning",
    ],
  },
  {
    phase: "Ongoing",
    title: "Execution & Accountability",
    items: [
      "Monthly advisory check-ins",
      "Implementation support and guidance",
      "Progress tracking against milestones",
      "Exit-readiness benchmarking",
    ],
  },
];

export default function ScaleExitPage() {
  return (
    <>
      <PageHeader
        label="Scale & Exit"
        heading="Build Value Before You Sell"
        subheading="Not ready to exit yet? Good. Let's use that time to increase your business value, strengthen your operations, and position you for a premium exit on your timeline."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Scale & Exit" },
        ]}
      />

      <Divider />

      {/* The Concept */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12 max-w-3xl">
            <SectionLabel className="mb-4">The Opportunity</SectionLabel>
            <SectionHeading className="mb-4">
              Most Owners Leave Money on the Table
            </SectionHeading>
            <SectionSubheading>
              The difference between selling a business that&apos;s &quot;doing
              okay&quot; and one that&apos;s optimized for exit can be 2–3x in
              valuation. We help you close that gap — methodically, with a clear
              plan and measurable milestones.
            </SectionSubheading>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  metric: "2–3x",
                  label: "Potential Value Increase",
                  description: "Through operational and financial optimization",
                },
                {
                  metric: "12–36",
                  label: "Months Typical Timeline",
                  description: "From assessment to exit-ready positioning",
                },
                {
                  metric: "51+",
                  label: "Years Experience",
                  description: "In building and scaling businesses",
                },
              ].map((stat) => (
                <Card key={stat.label} variant="default" padding="lg" className="text-center">
                  <span className="text-gradient-gold font-display text-4xl font-bold">
                    {stat.metric}
                  </span>
                  <CardContent>
                    <h3 className="font-semibold text-text-primary mb-1">
                      {stat.label}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {stat.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* Growth Areas */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Growth Advisory</SectionLabel>
            <SectionHeading className="mb-4">
              Where We Help You Build Value
            </SectionHeading>
            <SectionSubheading>
              We focus on the areas that directly impact your business valuation
              and attractiveness to buyers.
            </SectionSubheading>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {growthAreas.map((area) => {
              const Icon = area.icon;
              return (
                <motion.div key={area.title} variants={fadeInUp}>
                  <Card variant="hover" padding="lg" className="h-full">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-subtle border border-emerald-dark/30 mb-4">
                      <Icon className="h-5 w-5 text-emerald-light" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {area.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {area.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* 90-Day Assessment */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <SectionLabel>The Process</SectionLabel>
              <Badge variant="gold">90-Day Scale Assessment</Badge>
            </div>
            <SectionHeading className="mb-4">
              A Clear Path From Assessment to Exit-Ready
            </SectionHeading>
            <SectionSubheading>
              Our structured engagement starts with a diagnostic assessment and
              builds into an ongoing advisory relationship.
            </SectionSubheading>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {assessmentSteps.map((step) => (
              <motion.div key={step.phase} variants={fadeInUp}>
                <Card variant="default" padding="lg" className="h-full">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="h-4 w-4 text-gold" />
                    <Badge variant="gold">{step.phase}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-4">
                    {step.title}
                  </h3>
                  <CardContent className="mt-0">
                    <ul className="space-y-2.5">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle className="h-4 w-4 text-emerald-light shrink-0 mt-0.5" />
                          <span className="text-sm text-text-secondary leading-relaxed">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* Intake Form */}
      <Section id="scale-form">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <SectionLabel className="mb-4 justify-center">
              Get Started
            </SectionLabel>
            <SectionHeading className="mb-4">
              Request a Scale Assessment
            </SectionHeading>
            <SectionSubheading className="mx-auto">
              Tell us about your business and growth goals. We&apos;ll start with
              a confidential consultation.
            </SectionSubheading>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <IntakeForm initialLeadType="scaler" />
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* Bottom CTA */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="text-center"
        >
          <motion.div variants={fadeInUp}>
            <p className="text-text-secondary mb-6">
              Ready to sell now instead? We can help with that too.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                <Link href="/sellers">For Sellers</Link>
              </Button>
              <Button asChild variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                <Link href="/contact">Book an Intro Call</Link>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
}
