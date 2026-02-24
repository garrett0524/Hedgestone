"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Shield,
  BarChart3,
  Users,
  Handshake,
  FileCheck,
  Search,
  CheckCircle,
  ArrowRight,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionLabel, SectionHeading, SectionSubheading } from "@/components/ui/heading";
import { Card, CardContent } from "@/components/ui/card";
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

const services = [
  {
    icon: BarChart3,
    title: "Business Valuation",
    description:
      "A comprehensive, defensible valuation based on real financials, market comps, and adjusted earnings — not guesswork.",
  },
  {
    icon: FileCheck,
    title: "Exit Planning",
    description:
      "Strategic roadmap to maximize your business value before going to market, including timing, positioning, and readiness.",
  },
  {
    icon: Search,
    title: "Buyer Outreach & Marketing",
    description:
      "Confidential, targeted outreach to qualified buyers through our network and curated channels — no public listings without your consent.",
  },
  {
    icon: Handshake,
    title: "Negotiation & Deal Structure",
    description:
      "Expert negotiation to protect your interests, optimize deal terms, and structure the transaction for the best outcome.",
  },
  {
    icon: Users,
    title: "Transition & Close Support",
    description:
      "Guidance through due diligence, legal coordination, and a clean closing process with minimal disruption to your operations.",
  },
  {
    icon: Shield,
    title: "Confidentiality Management",
    description:
      "Every step of the process is managed with discretion. NDAs, controlled information release, and private buyer screening.",
  },
];

const checklist = [
  "3 years of financial statements (P&L, balance sheet)",
  "Tax returns for the past 2–3 years",
  "Owner compensation and add-back details",
  "Brief operations overview (team, key customers, contracts)",
  "Lease agreements or real estate details (if applicable)",
  "Any outstanding liabilities or legal matters",
];

export default function SellersPage() {
  return (
    <>
      <PageHeader
        label="For Sellers"
        heading="Exit with Confidence and Clarity"
        subheading="Your business represents years of work. We help you understand its true value, find the right buyer, and close on terms that reflect what you've built — all with absolute discretion."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Sellers" },
        ]}
      />

      <Divider />

      {/* Services Grid */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">What We Deliver</SectionLabel>
            <SectionHeading className="mb-4">
              Full-Service Sell-Side Advisory
            </SectionHeading>
            <SectionSubheading>
              From initial valuation to final close, we manage every aspect of the
              sale process with operator-level insight.
            </SectionSubheading>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <motion.div key={service.title} variants={fadeInUp}>
                  <Card variant="hover" padding="lg" className="h-full">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-subtle border border-emerald-dark/30 mb-4">
                      <Icon className="h-5 w-5 text-emerald-light" />
                    </div>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {service.description}
                    </p>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* Why Sellers Choose Hedgestone */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Why Hedgestone</SectionLabel>
            <SectionHeading className="mb-4">
              Your Business Deserves More Than a Listing
            </SectionHeading>
            <SectionSubheading>
              We don&apos;t just list your business and wait. We actively manage
              every phase of the sale with the same intensity you brought to
              building it.
            </SectionSubheading>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2">
            <motion.div variants={fadeInUp}>
              <Card variant="default" padding="lg">
                <CardContent className="mt-0 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-gradient-gold font-display text-2xl font-bold">
                      51+
                    </span>
                    <div>
                      <h3 className="font-semibold text-text-primary">
                        Years Combined Experience
                      </h3>
                      <p className="text-sm text-text-secondary mt-1">
                        Our principals bring decades of real-world experience in
                        sales, marketing, operations, and business brokerage.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card variant="default" padding="lg">
                <CardContent className="mt-0 space-y-4">
                  <div className="flex items-start gap-3">
                    <Shield className="h-8 w-8 text-emerald-light shrink-0" />
                    <div>
                      <h3 className="font-semibold text-text-primary">
                        Confidentiality First
                      </h3>
                      <p className="text-sm text-text-secondary mt-1">
                        Every engagement begins with a confidentiality framework.
                        Your employees, customers, and competitors won&apos;t know
                        you&apos;re considering a sale.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* What We'll Ask For */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Getting Started</SectionLabel>
            <SectionHeading className="mb-4">
              What We&apos;ll Need From You
            </SectionHeading>
            <SectionSubheading>
              To provide an accurate valuation and build a compelling offering, we
              typically request the following. Don&apos;t worry — we&apos;ll guide you
              through every step.
            </SectionSubheading>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card variant="default" padding="lg" className="max-w-2xl">
              <ul className="space-y-3">
                {checklist.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-emerald-light shrink-0 mt-0.5" />
                    <span className="text-sm text-text-secondary leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </motion.div>
      </Section>

      <Divider />

      {/* Intake Form */}
      <Section id="seller-form">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <SectionLabel className="mb-4 justify-center">
              Start the Conversation
            </SectionLabel>
            <SectionHeading className="mb-4">
              Request a Confidential Valuation
            </SectionHeading>
            <SectionSubheading className="mx-auto">
              Tell us about your business. All inquiries are handled with strict
              confidentiality.
            </SectionSubheading>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <IntakeForm initialLeadType="seller" />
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
              Prefer to talk first? Schedule a confidential intro call.
            </p>
            <Button asChild variant="secondary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
              <Link href="/contact">Book an Intro Call</Link>
            </Button>
          </motion.div>
        </motion.div>
      </Section>
    </>
  );
}
