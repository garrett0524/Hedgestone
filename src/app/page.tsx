"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingUp,
  Target,
  Layers,
  Shield,
  BarChart3,
  Users,
  Quote,
  ArrowRight,
  Clock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Section } from "@/components/ui/section";
import {
  SectionLabel,
  SectionHeading,
  SectionSubheading,
  DisplayHeading,
} from "@/components/ui/heading";
import { Divider } from "@/components/ui/divider";

/* ─── Animation Variants ─── */

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const, delay: i * 0.12 },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const staggerChild = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

/* ─── Data ─── */

const pillars = [
  {
    icon: TrendingUp,
    title: "Sell Your Business",
    description:
      "Exit with confidence. We handle valuations, buyer outreach, negotiation, and close support — with absolute discretion.",
    linkText: "For Sellers",
    href: "/sellers",
  },
  {
    icon: Target,
    title: "Acquire a Business",
    description:
      "Find the right opportunity. We source, screen, and support you through diligence, financing, and close.",
    linkText: "For Buyers",
    href: "/buyers",
  },
  {
    icon: Layers,
    title: "Scale, Then Exit",
    description:
      "Not ready to sell yet? We'll help you build value through ops, sales, and marketing improvements — then exit on your terms.",
    linkText: "Scale & Exit",
    href: "/scale-exit",
  },
];

const approachItems = [
  {
    icon: Shield,
    title: "Absolute Discretion",
    description:
      "Your identity and business details remain confidential until you decide otherwise. No public listings without your consent.",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Clarity",
    description:
      "Every decision backed by real financials, market comps, and strategic analysis. No guesswork.",
  },
  {
    icon: Users,
    title: "Operator-Level Insight",
    description:
      "Our principals have built, scaled, and sold businesses. We advise from experience, not theory.",
  },
];

const differentiators = [
  {
    number: "01",
    title: "51+ Years Combined Experience",
    description:
      "Across sales, marketing, operations, and brokerage — real entrepreneurial depth.",
  },
  {
    number: "02",
    title: "Execution, Not Just Advice",
    description:
      "We don't hand you a report and walk away. We're in the trenches with you through close.",
  },
  {
    number: "03",
    title: "Network & Reach",
    description:
      "Access to qualified buyers, capital sources, and professional services built over decades.",
  },
  {
    number: "04",
    title: "Confidentiality First",
    description:
      "Every engagement begins with a confidentiality framework. Your business, your terms.",
  },
];

const processSteps = [
  {
    step: 1,
    title: "Discover",
    description: "Confidential consultation to understand your goals",
  },
  {
    step: 2,
    title: "Valuation",
    description: "Comprehensive business valuation and market analysis",
  },
  {
    step: 3,
    title: "Strategy",
    description: "Custom strategy tailored to your timeline and outcome",
  },
  {
    step: 4,
    title: "Execution",
    description:
      "Active management of outreach, negotiations, and diligence",
  },
  {
    step: 5,
    title: "Close",
    description: "Final agreements, transition support, and a clean close",
  },
];

const testimonials = [
  {
    quote:
      "Hedgestone handled everything with professionalism and discretion. The valuation alone gave us the clarity we needed to make the right decision.",
    attribution: "Client, Manufacturing",
  },
  {
    quote:
      "Their operator background made all the difference. They understood our business from day one.",
    attribution: "Client, Home Services",
  },
  {
    quote:
      "We came in looking to sell and left with a growth plan that doubled our value first. Couldn't have asked for better guidance.",
    attribution: "Client, Digital Services",
  },
];

const insights = [
  {
    title:
      "Understanding SDE vs. EBITDA: Which Metric Matters for Your Sale?",
    category: "Exit Planning",
    excerpt:
      "The valuation metric you choose can shift your sale price by hundreds of thousands. Here's how to determine which one applies to your business.",
    date: "Feb 2025",
  },
  {
    title: "5 Questions Every Buyer Should Ask Before Signing an LOI",
    category: "Acquisitions",
    excerpt:
      "A letter of intent sets the tone for the entire deal. Make sure you're asking the right questions before you commit.",
    date: "Jan 2025",
  },
  {
    title:
      "Why Most Business Owners Wait Too Long to Start Exit Planning",
    category: "Strategy",
    excerpt:
      "The best exits are built over years, not weeks. Learn why early planning dramatically increases your outcome.",
    date: "Dec 2024",
  },
];

/* ─── Page Component ─── */

export default function HomePage() {
  return (
    <>
      {/* ════════════════════════════════════════════════════════════
          1. HERO
      ════════════════════════════════════════════════════════════ */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Background elements */}
        <div className="pointer-events-none absolute inset-0">
          {/* Radial emerald glow */}
          <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow opacity-60 blur-3xl" />
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(240,237,232,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(240,237,232,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
          {/* Top gradient fade for navbar area */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg-base to-transparent" />
        </div>

        <div className="container-default relative z-10">
          <motion.div
            className="mx-auto flex max-w-3xl flex-col items-center text-center"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} custom={0}>
              <Badge className="mb-8">
                Private Advisory &middot; Est. 2024
              </Badge>
            </motion.div>

            <motion.div variants={fadeInUp} custom={1}>
              <DisplayHeading className="mb-6">
                Discreet Advisory for Business Owners Who Build to Last
              </DisplayHeading>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              custom={2}
              className="mb-10 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Hedgestone guides owners through valuations, exits, acquisitions,
              and growth — with the discretion and operator-level insight your
              business deserves.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              custom={3}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">Request Confidential Valuation</Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/contact">Book an Intro Call</Link>
              </Button>
            </motion.div>

            <motion.p
              variants={fadeInUp}
              custom={4}
              className="mt-10 text-sm text-text-muted"
            >
              51+ years combined entrepreneurial experience
            </motion.p>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          2. WHAT WE DO (3 Pillars)
      ════════════════════════════════════════════════════════════ */}
      <Section id="what-we-do">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={staggerChild} className="mb-4">
            <SectionLabel>What We Do</SectionLabel>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-6 text-center">
            <SectionHeading>Three Paths. One Trusted Partner.</SectionHeading>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-14 text-center">
            <SectionSubheading className="mx-auto">
              Whether you are selling, acquiring, or scaling your business,
              Hedgestone provides the guidance and execution to achieve your
              goals.
            </SectionSubheading>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid w-full gap-6 md:grid-cols-3"
          >
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <motion.div key={pillar.title} variants={staggerChild}>
                  <Card variant="hover" padding="lg" className="flex h-full flex-col">
                    <CardHeader>
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-subtle">
                        <Icon className="h-6 w-6 text-emerald-light" />
                      </div>
                      <h3 className="font-display text-xl font-semibold text-text-primary">
                        {pillar.title}
                      </h3>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-sm leading-relaxed text-text-secondary">
                        {pillar.description}
                      </p>
                    </CardContent>
                    <CardFooter className="border-t-0 mt-auto pt-2">
                      <Link
                        href={pillar.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-light transition-colors hover:text-emerald"
                      >
                        {pillar.linkText}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </CardFooter>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          3. THE HEDGESTONE APPROACH
      ════════════════════════════════════════════════════════════ */}
      <Section id="approach">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={staggerChild} className="mb-4">
            <SectionLabel>Our Approach</SectionLabel>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-14 text-center">
            <SectionHeading>
              Operator-Minded. Data-Driven. Discreet.
            </SectionHeading>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid w-full gap-8 md:grid-cols-3"
          >
            {approachItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  variants={staggerChild}
                  className="flex flex-col items-center text-center"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-border-accent bg-emerald-subtle">
                    <Icon className="h-6 w-6 text-emerald-light" />
                  </div>
                  <h3 className="mb-3 font-display text-lg font-semibold text-text-primary">
                    {item.title}
                  </h3>
                  <p className="max-w-xs text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          4. WHY HEDGESTONE
      ════════════════════════════════════════════════════════════ */}
      <Section id="why-hedgestone">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={staggerChild} className="mb-4">
            <SectionLabel>Why Hedgestone</SectionLabel>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-14 text-center">
            <SectionHeading>Built Different</SectionHeading>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid w-full gap-6 sm:grid-cols-2"
          >
            {differentiators.map((item) => (
              <motion.div key={item.number} variants={staggerChild}>
                <Card variant="default" padding="lg" className="flex h-full items-start gap-5">
                  <span className="shrink-0 font-display text-2xl font-bold text-gradient-gold">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="mb-2 font-display text-lg font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          5. PROCESS STRIP
      ════════════════════════════════════════════════════════════ */}
      <Section id="process">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={staggerChild} className="mb-4">
            <SectionLabel>Our Process</SectionLabel>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-14 text-center">
            <SectionHeading>From Discovery to Close</SectionHeading>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="relative grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-5"
          >
            {/* Connecting line (desktop only) */}
            <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-border-accent to-transparent lg:block" />

            {processSteps.map((step) => (
              <motion.div
                key={step.step}
                variants={staggerChild}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 bg-bg-elevated">
                  <span className="font-display text-xl font-bold text-gradient-gold">
                    {step.step}
                  </span>
                </div>
                <h3 className="mb-2 font-display text-base font-semibold text-text-primary">
                  {step.title}
                </h3>
                <p className="max-w-[200px] text-xs leading-relaxed text-text-secondary">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          6. TESTIMONIALS
      ════════════════════════════════════════════════════════════ */}
      <Section id="testimonials">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={staggerChild} className="mb-4">
            <SectionLabel>What Clients Say</SectionLabel>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-14 text-center">
            <SectionHeading>Trusted by Business Owners</SectionHeading>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid w-full gap-6 md:grid-cols-3"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div key={index} variants={staggerChild}>
                <Card variant="default" padding="lg" className="flex h-full flex-col">
                  <Quote className="mb-4 h-8 w-8 text-emerald-dark opacity-60" />
                  <p className="flex-1 text-sm italic leading-relaxed text-text-secondary">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <p className="text-xs font-medium text-text-muted">
                      &mdash; {testimonial.attribution}
                    </p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          7. INSIGHTS (Mini Blog)
      ════════════════════════════════════════════════════════════ */}
      <Section id="insights">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="flex flex-col items-center"
        >
          <motion.div variants={staggerChild} className="mb-4">
            <SectionLabel>Insights</SectionLabel>
          </motion.div>
          <motion.div variants={staggerChild} className="mb-14 text-center">
            <SectionHeading>Perspectives for Business Owners</SectionHeading>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid w-full gap-6 md:grid-cols-3"
          >
            {insights.map((article, index) => (
              <motion.div key={index} variants={staggerChild}>
                <Card variant="hover" padding="none" className="flex h-full flex-col overflow-hidden">
                  {/* Top accent bar */}
                  <div className="h-1 w-full bg-gradient-to-r from-emerald-dark via-emerald to-emerald-dark" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <Badge variant="outline" className="text-[10px]">
                        {article.category}
                      </Badge>
                      <span className="flex items-center gap-1 text-[11px] text-text-muted">
                        <Clock className="h-3 w-3" />
                        {article.date}
                      </span>
                    </div>
                    <h3 className="mb-3 font-display text-base font-semibold leading-snug text-text-primary">
                      {article.title}
                    </h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-text-secondary">
                      {article.excerpt}
                    </p>
                    <Link
                      href="#"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-light transition-colors hover:text-emerald"
                    >
                      Read more
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* ════════════════════════════════════════════════════════════
          8. FINAL CTA BAND
      ════════════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-28">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-glow opacity-50 blur-3xl" />
        </div>

        <div className="container-default relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="mx-auto flex max-w-2xl flex-col items-center text-center"
          >
            <motion.div variants={staggerChild}>
              <SectionHeading className="mb-6">
                Start Your Confidential Conversation
              </SectionHeading>
            </motion.div>

            <motion.p
              variants={staggerChild}
              className="mb-10 text-base leading-relaxed text-text-secondary sm:text-lg"
            >
              Whether you&apos;re ready to sell, looking to acquire, or planning
              your next move — we&apos;re here to listen.
            </motion.p>

            <motion.div
              variants={staggerChild}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Button variant="primary" size="lg" asChild>
                <Link href="/contact">Request Valuation</Link>
              </Button>
              <Button variant="gold" size="lg" asChild>
                <Link href="/contact">Book a Call</Link>
              </Button>
            </motion.div>

            <motion.p
              variants={staggerChild}
              className="mt-8 text-xs text-text-muted"
            >
              All inquiries are treated with strict confidentiality.
            </motion.p>
          </motion.div>
        </div>
      </section>
    </>
  );
}
