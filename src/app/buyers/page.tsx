"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Search,
  Filter,
  BarChart3,
  FileCheck,
  Handshake,
  ArrowRight,
  CheckCircle,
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
    icon: Search,
    title: "Deal Sourcing",
    description:
      "Access off-market opportunities and curated listings matched to your acquisition criteria, industry, and budget.",
  },
  {
    icon: Filter,
    title: "Screening & Qualification",
    description:
      "We filter out the noise. Every opportunity presented to you has been vetted for financial viability and strategic fit.",
  },
  {
    icon: BarChart3,
    title: "Financial Analysis",
    description:
      "Detailed review of financials, add-backs, revenue trends, and risk factors — so you buy with clarity, not hope.",
  },
  {
    icon: FileCheck,
    title: "Due Diligence Support",
    description:
      "We coordinate the diligence process with legal, accounting, and operational review to ensure nothing is missed.",
  },
  {
    icon: Handshake,
    title: "Negotiation & Close",
    description:
      "Expert deal structuring and negotiation to protect your downside and set you up for a successful transition.",
  },
];

const buyerProfile = [
  "What industries and business models interest you",
  "Your geographic preferences and flexibility",
  "Acquisition budget and financing approach",
  "Your background and operational experience",
  "Timeline and urgency level",
  "Whether you're a first-time buyer or experienced acquirer",
];

export default function BuyersPage() {
  return (
    <>
      <PageHeader
        label="For Buyers"
        heading="Find the Right Business to Acquire"
        subheading="Whether you're a first-time acquirer or an experienced operator, we help you find, evaluate, and close the right deal — efficiently and with confidence."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Buyers" },
        ]}
      />

      <Divider />

      {/* Services */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Buy-Side Advisory</SectionLabel>
            <SectionHeading className="mb-4">
              From Search to Close
            </SectionHeading>
            <SectionSubheading>
              We manage every stage of the acquisition process — sourcing,
              screening, diligence, negotiation, and close.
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

      {/* Why Hedgestone for Buyers */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Our Edge</SectionLabel>
            <SectionHeading className="mb-4">
              Operator Insight, Buyer Advantage
            </SectionHeading>
            <SectionSubheading>
              Our team has built, operated, and sold businesses. We evaluate
              acquisitions the way an operator would — not just the way a
              spreadsheet does.
            </SectionSubheading>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Off-Market Access",
                description:
                  "Our network and outreach capabilities surface opportunities that never hit public marketplaces.",
              },
              {
                number: "02",
                title: "Operational Due Diligence",
                description:
                  "We look beyond the financials — at teams, processes, customer concentration, and scalability.",
              },
              {
                number: "03",
                title: "Post-Acquisition Support",
                description:
                  "Need help with the transition? Our advisory extends past close to help you hit the ground running.",
              },
            ].map((item) => (
              <motion.div key={item.number} variants={fadeInUp}>
                <Card variant="default" padding="lg" className="h-full">
                  <span className="text-gradient-gold font-display text-3xl font-bold">
                    {item.number}
                  </span>
                  <CardContent>
                    <h3 className="text-lg font-semibold text-text-primary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Divider />

      {/* Buyer Profile */}
      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-12">
            <SectionLabel className="mb-4">Building Your Profile</SectionLabel>
            <SectionHeading className="mb-4">
              Help Us Understand What You&apos;re Looking For
            </SectionHeading>
            <SectionSubheading>
              The more we know about your criteria, the faster we can match you
              with the right opportunity. Here&apos;s what we&apos;ll cover in our
              initial conversation.
            </SectionSubheading>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card variant="default" padding="lg" className="max-w-2xl">
              <ul className="space-y-3">
                {buyerProfile.map((item) => (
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
      <Section id="buyer-form">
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
              Tell Us What You&apos;re Looking For
            </SectionHeading>
            <SectionSubheading className="mx-auto">
              Share your acquisition criteria and we&apos;ll start matching you
              with opportunities.
            </SectionSubheading>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <IntakeForm initialLeadType="buyer" />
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
              Have questions about the acquisition process? Let&apos;s talk.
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
