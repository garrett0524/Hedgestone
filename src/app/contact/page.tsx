"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Shield,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
  Loader2,
  Send,
} from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/ui/section";
import { SectionLabel, SectionHeading } from "@/components/ui/heading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Divider } from "@/components/ui/divider";

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

/* ─── Contact Form Schema ─── */

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Please provide more detail"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const subjectOptions = [
  { value: "general", label: "General Inquiry" },
  { value: "valuation", label: "Business Valuation" },
  { value: "selling", label: "Selling a Business" },
  { value: "buying", label: "Buying a Business" },
  { value: "scale", label: "Growth Advisory / Scale & Exit" },
  { value: "other", label: "Other" },
];

export default function ContactPage() {
  const [submitState, setSubmitState] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormData) {
    setSubmitState("loading");
    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadType: "seller",
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          notes: `[Contact Form - ${data.subject}] ${data.message}`,
          companyName: "N/A (Contact Form)",
          industry: "N/A",
          location: "N/A",
          revenueRange: "Under $500K",
          timelineToSell: "Just exploring",
        }),
      });

      if (!res.ok) throw new Error("Failed to submit");
      setSubmitState("success");
    } catch {
      setSubmitState("error");
    }
  }

  return (
    <>
      <PageHeader
        label="Contact"
        heading="Start a Confidential Conversation"
        subheading="Whether you have a specific question or want to explore your options, we're here to listen. Every inquiry is treated with strict confidentiality."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
      />

      <Divider />

      <Section>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
        >
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Form */}
            <motion.div variants={fadeInUp} className="lg:col-span-3">
              <Card variant="default" padding="lg">
                {submitState === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-12"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald/20 mb-6">
                      <CheckCircle className="h-8 w-8 text-emerald-light" />
                    </div>
                    <h2 className="text-2xl font-semibold text-text-primary mb-2">
                      Message Received
                    </h2>
                    <p className="text-text-secondary max-w-md">
                      Thank you for reaching out. A member of our team will respond
                      within one business day.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} noValidate>
                    <h2 className="text-xl font-semibold text-text-primary mb-1">
                      Send Us a Message
                    </h2>
                    <p className="text-sm text-text-secondary mb-6">
                      Fields marked with{" "}
                      <span className="text-red-400">*</span> are required.
                    </p>

                    <div className="space-y-5">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                          label="Full Name *"
                          placeholder="Your name"
                          error={errors.name?.message}
                          {...register("name")}
                        />
                        <Input
                          label="Email Address *"
                          type="email"
                          placeholder="you@company.com"
                          error={errors.email?.message}
                          {...register("email")}
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Input
                          label="Phone Number"
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          error={errors.phone?.message}
                          {...register("phone")}
                        />
                        <Select
                          label="Subject *"
                          placeholder="Select a topic"
                          options={subjectOptions}
                          error={errors.subject?.message}
                          {...register("subject")}
                        />
                      </div>

                      <Textarea
                        label="Message *"
                        placeholder="How can we help you?"
                        rows={5}
                        error={errors.message?.message}
                        {...register("message")}
                      />
                    </div>

                    {submitState === "error" && (
                      <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3">
                        <p className="text-sm text-red-400">
                          Something went wrong. Please try again or email us
                          directly.
                        </p>
                      </div>
                    )}

                    <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <p className="text-xs text-text-muted flex items-center gap-1.5">
                        <Shield className="h-3.5 w-3.5 shrink-0" />
                        Your information is kept strictly confidential.
                      </p>
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        disabled={submitState === "loading"}
                        leftIcon={
                          submitState === "loading" ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Send className="h-4 w-4" />
                          )
                        }
                      >
                        {submitState === "loading"
                          ? "Sending..."
                          : "Send Message"}
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            </motion.div>

            {/* Sidebar */}
            <motion.div variants={fadeInUp} className="lg:col-span-2 space-y-6">
              {/* Contact Details */}
              <Card variant="default" padding="lg">
                <h3 className="text-lg font-semibold text-text-primary mb-5">
                  Get in Touch
                </h3>
                <CardContent className="mt-0 space-y-4">
                  <a
                    href="mailto:contact@hedgestone.com"
                    className="flex items-center gap-3 group"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-subtle border border-emerald-dark/30">
                      <Mail className="h-4 w-4 text-emerald-light" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Email</p>
                      <p className="text-sm text-text-primary group-hover:text-emerald-light transition-colors">
                        contact@hedgestone.com
                      </p>
                    </div>
                  </a>

                  <a href="tel:+15551234567" className="flex items-center gap-3 group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-subtle border border-emerald-dark/30">
                      <Phone className="h-4 w-4 text-emerald-light" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Phone</p>
                      <p className="text-sm text-text-primary group-hover:text-emerald-light transition-colors">
                        (555) 123-4567
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-subtle border border-emerald-dark/30">
                      <MapPin className="h-4 w-4 text-emerald-light" />
                    </div>
                    <div>
                      <p className="text-xs text-text-muted">Location</p>
                      <p className="text-sm text-text-primary">
                        United States — Remote Advisory
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Calendly Placeholder */}
              <Card variant="hover" padding="lg">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold-muted border border-gold/20">
                    <Calendar className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-text-primary">
                      Book a Call
                    </h3>
                    <p className="text-xs text-text-muted">
                      Schedule a confidential intro call
                    </p>
                  </div>
                </div>
                <CardContent className="mt-0">
                  <p className="text-sm text-text-secondary mb-4">
                    Prefer to speak directly? Schedule a 30-minute confidential
                    consultation at a time that works for you.
                  </p>
                  {/* Replace href with actual Calendly link */}
                  <Button
                    asChild
                    variant="gold"
                    size="md"
                    className="w-full"
                    leftIcon={<Calendar className="h-4 w-4" />}
                  >
                    <a
                      href="#calendly"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Schedule a Call
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Confidentiality Note */}
              <Card variant="default" padding="md" className="border-emerald-dark/30">
                <div className="flex gap-3">
                  <Shield className="h-5 w-5 text-emerald-light shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-text-primary mb-1">
                      Confidentiality Commitment
                    </h4>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      Every communication with Hedgestone is treated as
                      confidential. We do not share your information with third
                      parties. Your inquiry, your business details, and your
                      identity remain private unless you explicitly authorize
                      otherwise.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>
      </Section>
    </>
  );
}
