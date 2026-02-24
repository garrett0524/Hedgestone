"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Target,
  Layers,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Shield,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Select, type SelectOption } from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

import {
  type LeadType,
  type IntakeFormData,
  type SellerFormData,
  type BuyerFormData,
  type ScalerFormData,
  schemaByLeadType,
  REVENUE_RANGES,
  EBITDA_RANGES,
  SELLER_TIMELINES,
  BUYER_BUDGETS,
  BUYER_TIMELINES,
  SCALER_CONSTRAINTS,
  SCALER_EXIT_TIMELINES,
} from "@/lib/schemas";

/* ─── Constants ─── */

const STEPS = [
  { label: "Select Type", shortLabel: "Type" },
  { label: "Your Details", shortLabel: "Details" },
  { label: "Review", shortLabel: "Review" },
] as const;

interface LeadTypeOption {
  type: LeadType;
  icon: React.ElementType;
  title: string;
  description: string;
}

const LEAD_TYPE_OPTIONS: LeadTypeOption[] = [
  {
    type: "seller",
    icon: TrendingUp,
    title: "Business Seller",
    description: "I'm ready to explore selling my business",
  },
  {
    type: "buyer",
    icon: Target,
    title: "Business Buyer",
    description: "I'm looking to acquire a business",
  },
  {
    type: "scaler",
    icon: Layers,
    title: "Scale & Exit",
    description: "I want to grow my business value before exiting",
  },
];

/* ─── Select option helpers ─── */

function toSelectOptions(values: readonly string[]): SelectOption[] {
  return values.map((v) => ({ value: v, label: v }));
}

const revenueOptions = toSelectOptions(REVENUE_RANGES);
const ebitdaOptions = toSelectOptions(EBITDA_RANGES);
const sellerTimelineOptions = toSelectOptions(SELLER_TIMELINES);
const buyerBudgetOptions = toSelectOptions(BUYER_BUDGETS);
const buyerTimelineOptions = toSelectOptions(BUYER_TIMELINES);
const constraintOptions = toSelectOptions(SCALER_CONSTRAINTS);
const exitTimelineOptions = toSelectOptions(SCALER_EXIT_TIMELINES);

/* ─── Animation variants ─── */

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -80 : 80,
    opacity: 0,
  }),
};

/* ─── Label map for review step ─── */

const FIELD_LABELS: Record<string, string> = {
  name: "Full Name",
  email: "Email Address",
  phone: "Phone Number",
  notes: "Additional Notes",
  companyName: "Company Name",
  industry: "Industry",
  location: "Location",
  revenueRange: "Annual Revenue",
  ebitdaRange: "EBITDA Range",
  timelineToSell: "Timeline to Sell",
  reasonForSelling: "Reason for Selling",
  preferredIndustries: "Preferred Industries",
  locationPreference: "Location Preference",
  budgetRange: "Acquisition Budget",
  timeline: "Timeline",
  businessName: "Business Name",
  mainConstraint: "Main Constraint",
  timelineToExit: "Timeline to Exit",
};

const LEAD_TYPE_LABELS: Record<LeadType, string> = {
  seller: "Business Seller",
  buyer: "Business Buyer",
  scaler: "Scale & Exit",
};

/* ─── Props ─── */

export interface IntakeFormProps {
  /** Pre-select a lead type (e.g. from a service page CTA) */
  initialLeadType?: LeadType;
}

/* ─── Component ─── */

export function IntakeForm({ initialLeadType }: IntakeFormProps) {
  const [step, setStep] = React.useState(initialLeadType ? 1 : 0);
  const [direction, setDirection] = React.useState(1);
  const [selectedType, setSelectedType] = React.useState<LeadType | null>(
    initialLeadType ?? null
  );
  const [submitState, setSubmitState] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [submitError, setSubmitError] = React.useState<string | null>(null);
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);

  // The schema depends on the selected type. We fall back to seller schema
  // as a safe default but the form is not rendered until type is selected.
  const activeSchema =
    selectedType != null ? schemaByLeadType[selectedType] : schemaByLeadType.seller;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    getValues,
    trigger,
  } = useForm<IntakeFormData>({
    resolver: zodResolver(activeSchema),
    defaultValues: {
      leadType: selectedType ?? "seller",
      name: "",
      email: "",
      phone: "",
      notes: "",
    } as IntakeFormData,
  });

  /* Reset form when lead type changes */
  React.useEffect(() => {
    if (selectedType) {
      const defaults: Record<string, string> = {
        leadType: selectedType,
        name: "",
        email: "",
        phone: "",
        notes: "",
      };

      if (selectedType === "seller") {
        defaults.companyName = "";
        defaults.industry = "";
        defaults.location = "";
        defaults.revenueRange = "";
        defaults.ebitdaRange = "";
        defaults.timelineToSell = "";
        defaults.reasonForSelling = "";
      } else if (selectedType === "buyer") {
        defaults.preferredIndustries = "";
        defaults.locationPreference = "";
        defaults.budgetRange = "";
        defaults.timeline = "";
      } else {
        defaults.businessName = "";
        defaults.industry = "";
        defaults.mainConstraint = "";
        defaults.timelineToExit = "";
      }

      reset(defaults as unknown as IntakeFormData);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedType]);

  /* ─── Navigation ─── */

  function goNext() {
    setDirection(1);
    setStep((s) => Math.min(s + 1, 2));
  }

  function goBack() {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleContinueToReview() {
    const valid = await trigger();
    if (valid) goNext();
  }

  function handleSelectType(type: LeadType) {
    setSelectedType(type);
  }

  /* ─── Submit ─── */

  async function onSubmit(data: IntakeFormData) {
    setSubmitState("loading");
    setSubmitError(null);

    try {
      const res = await fetch("/api/intake", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error ?? "Submission failed");
      }

      setSubmittedId(json.id);
      setSubmitState("success");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
      setSubmitState("error");
    }
  }

  /* ─── Progress Bar ─── */

  function StepIndicator() {
    return (
      <div className="mb-8">
        {/* Step labels */}
        <div className="flex justify-between mb-3">
          {STEPS.map((s, i) => (
            <div key={s.label} className="flex items-center gap-2">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300",
                  i < step
                    ? "bg-emerald text-white"
                    : i === step
                      ? "bg-emerald/20 text-emerald-light border border-emerald"
                      : "bg-bg-muted text-text-muted"
                )}
              >
                {i < step ? (
                  <CheckCircle className="h-4 w-4" />
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={cn(
                  "text-sm hidden sm:inline transition-colors duration-300",
                  i <= step ? "text-text-primary" : "text-text-muted"
                )}
              >
                {s.label}
              </span>
              <span
                className={cn(
                  "text-sm sm:hidden transition-colors duration-300",
                  i <= step ? "text-text-primary" : "text-text-muted"
                )}
              >
                {s.shortLabel}
              </span>
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="h-1 w-full rounded-full bg-bg-muted overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-emerald"
            initial={false}
            animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          />
        </div>
      </div>
    );
  }

  /* ─── Step 1: Lead Type Selection ─── */

  function StepOne() {
    return (
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">
          I am a...
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          Select the option that best describes your situation.
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {LEAD_TYPE_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedType === option.type;

            return (
              <button
                key={option.type}
                type="button"
                onClick={() => handleSelectType(option.type)}
                className={cn(
                  "group relative flex flex-col items-center gap-3 rounded-xl p-6 text-center",
                  "transition-all duration-300 cursor-pointer",
                  "border bg-bg-surface",
                  isSelected
                    ? "border-emerald shadow-[0_0_24px_rgba(45,122,80,0.2)] bg-emerald-subtle"
                    : "border-border-default hover:border-border-accent hover:bg-bg-elevated"
                )}
                aria-pressed={isSelected}
              >
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-lg transition-colors duration-300",
                    isSelected
                      ? "bg-emerald/20 text-emerald-light"
                      : "bg-bg-muted text-text-muted group-hover:text-text-secondary"
                  )}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-semibold text-text-primary">
                  {option.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex justify-end">
          <Button
            type="button"
            variant="primary"
            size="lg"
            disabled={!selectedType}
            onClick={goNext}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Continue
          </Button>
        </div>
      </div>
    );
  }

  /* ─── Step 2: Form Fields ─── */

  function StepTwo() {
    return (
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">
          Tell us about yourself
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          Fields marked with <span className="text-red-400">*</span> are
          required.
        </p>

        <div className="space-y-6">
          {/* Common fields */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Full Name *"
              placeholder="John Smith"
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Email Address *"
              type="email"
              placeholder="john@example.com"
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

            {/* Spacer for alignment on desktop */}
            <div className="hidden sm:block" />
          </div>

          {/* Divider */}
          <div className="section-divider" />

          {/* Type-specific fields */}
          {selectedType === "seller" && <SellerFields />}
          {selectedType === "buyer" && <BuyerFields />}
          {selectedType === "scaler" && <ScalerFields />}

          {/* Notes (shared) */}
          <Textarea
            label="Additional Notes"
            placeholder="Anything else you'd like us to know?"
            rows={3}
            error={errors.notes?.message}
            {...register("notes")}
          />
        </div>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            type="button"
            variant="secondary"
            onClick={goBack}
            leftIcon={<ArrowLeft className="h-4 w-4" />}
          >
            Back
          </Button>
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={handleContinueToReview}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Review & Submit
          </Button>
        </div>
      </div>
    );
  }

  /* ─ Seller-specific fields ─ */

  function SellerFields() {
    const sellerErrors = errors as Record<string, { message?: string }>;

    return (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Company Name *"
            placeholder="Acme Corp"
            error={sellerErrors.companyName?.message}
            {...register("companyName" as keyof IntakeFormData)}
          />
          <Input
            label="Industry *"
            placeholder="e.g. SaaS, Manufacturing, Healthcare"
            error={sellerErrors.industry?.message}
            {...register("industry" as keyof IntakeFormData)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Location *"
            placeholder="City, State"
            error={sellerErrors.location?.message}
            {...register("location" as keyof IntakeFormData)}
          />
          <Select
            label="Annual Revenue *"
            placeholder="Select revenue range"
            options={revenueOptions}
            error={sellerErrors.revenueRange?.message}
            {...register("revenueRange" as keyof IntakeFormData)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="EBITDA Range"
            placeholder="Select EBITDA range"
            options={ebitdaOptions}
            error={sellerErrors.ebitdaRange?.message}
            {...register("ebitdaRange" as keyof IntakeFormData)}
          />
          <Select
            label="Timeline to Sell *"
            placeholder="Select timeline"
            options={sellerTimelineOptions}
            error={sellerErrors.timelineToSell?.message}
            {...register("timelineToSell" as keyof IntakeFormData)}
          />
        </div>

        <Input
          label="Reason for Selling"
          placeholder="Retirement, new venture, partnership opportunity..."
          error={sellerErrors.reasonForSelling?.message}
          {...register("reasonForSelling" as keyof IntakeFormData)}
        />
      </>
    );
  }

  /* ─ Buyer-specific fields ─ */

  function BuyerFields() {
    const buyerErrors = errors as Record<string, { message?: string }>;

    return (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Preferred Industries *"
            placeholder="e.g. Technology, Healthcare, E-commerce"
            error={buyerErrors.preferredIndustries?.message}
            {...register("preferredIndustries" as keyof IntakeFormData)}
          />
          <Input
            label="Location Preference *"
            placeholder="e.g. Northeast US, Remote-friendly"
            error={buyerErrors.locationPreference?.message}
            {...register("locationPreference" as keyof IntakeFormData)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Acquisition Budget *"
            placeholder="Select budget range"
            options={buyerBudgetOptions}
            error={buyerErrors.budgetRange?.message}
            {...register("budgetRange" as keyof IntakeFormData)}
          />
          <Select
            label="Timeline *"
            placeholder="Select timeline"
            options={buyerTimelineOptions}
            error={buyerErrors.timeline?.message}
            {...register("timeline" as keyof IntakeFormData)}
          />
        </div>
      </>
    );
  }

  /* ─ Scaler-specific fields ─ */

  function ScalerFields() {
    const scalerErrors = errors as Record<string, { message?: string }>;

    return (
      <>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Business Name *"
            placeholder="Your Business Name"
            error={scalerErrors.businessName?.message}
            {...register("businessName" as keyof IntakeFormData)}
          />
          <Input
            label="Industry *"
            placeholder="e.g. SaaS, Manufacturing, Retail"
            error={scalerErrors.industry?.message}
            {...register("industry" as keyof IntakeFormData)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Select
            label="Main Growth Constraint *"
            placeholder="Select main constraint"
            options={constraintOptions}
            error={scalerErrors.mainConstraint?.message}
            {...register("mainConstraint" as keyof IntakeFormData)}
          />
          <Select
            label="Timeline to Exit *"
            placeholder="Select timeline"
            options={exitTimelineOptions}
            error={scalerErrors.timelineToExit?.message}
            {...register("timelineToExit" as keyof IntakeFormData)}
          />
        </div>
      </>
    );
  }

  /* ─── Step 3: Review & Submit ─── */

  function StepThree() {
    const values = getValues();

    // Build the list of fields to display, excluding leadType and empty values
    const displayFields = Object.entries(values)
      .filter(
        ([key, value]) =>
          key !== "leadType" && value !== undefined && value !== ""
      )
      .map(([key, value]) => ({
        label: FIELD_LABELS[key] ?? key,
        value: String(value),
      }));

    return (
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-2">
          Review your information
        </h2>
        <p className="text-text-secondary text-sm mb-6">
          Please confirm everything looks correct before submitting.
        </p>

        {/* Summary Card */}
        <Card variant="default" padding="md">
          {/* Lead type badge */}
          <div className="mb-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-subtle border border-emerald/30 px-3 py-1 text-sm font-medium text-emerald-light">
              {selectedType && LEAD_TYPE_LABELS[selectedType]}
            </span>
          </div>

          {/* Field list */}
          <div className="divide-y divide-border-subtle">
            {displayFields.map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 py-3"
              >
                <span className="text-sm text-text-muted w-44 shrink-0">
                  {label}
                </span>
                <span className="text-sm text-text-primary">{value}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Error message */}
        {submitState === "error" && submitError && (
          <div className="mt-4 flex items-start gap-3 rounded-lg bg-red-500/10 border border-red-500/30 p-4">
            <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-red-400 font-medium">
                Submission failed
              </p>
              <p className="text-sm text-red-400/80 mt-1">{submitError}</p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            type="button"
            variant="secondary"
            onClick={goBack}
            leftIcon={<ArrowLeft className="h-4 w-4" />}
            disabled={submitState === "loading"}
          >
            Back to Edit
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            disabled={submitState === "loading"}
            leftIcon={
              submitState === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Shield className="h-4 w-4" />
              )
            }
          >
            {submitState === "loading"
              ? "Submitting..."
              : submitState === "error"
                ? "Try Again"
                : "Submit Confidentially"}
          </Button>
        </div>
      </div>
    );
  }

  /* ─── Success State ─── */

  function SuccessMessage() {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="flex flex-col items-center text-center py-8"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald/20 mb-6">
          <CheckCircle className="h-8 w-8 text-emerald-light" />
        </div>

        <h2 className="text-2xl font-semibold text-text-primary mb-2">
          Thank You
        </h2>
        <p className="text-text-secondary max-w-md mb-2">
          Your inquiry has been received. A member of our team will be in
          touch within 24 hours.
        </p>
        {submittedId && (
          <p className="text-xs text-text-muted">
            Reference: {submittedId}
          </p>
        )}
      </motion.div>
    );
  }

  /* ─── Render ─── */

  if (submitState === "success") {
    return (
      <Card variant="default" padding="lg" className="mx-auto max-w-2xl">
        <SuccessMessage />
        <div className="text-center">
          <p className="text-xs text-text-muted flex items-center justify-center gap-1.5">
            <Shield className="h-3.5 w-3.5" />
            All submissions are treated with strict confidentiality.
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card variant="default" padding="lg" className="mx-auto max-w-2xl">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <StepIndicator />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            {step === 0 && <StepOne />}
            {step === 1 && <StepTwo />}
            {step === 2 && <StepThree />}
          </motion.div>
        </AnimatePresence>

        {/* Hidden input to submit leadType */}
        {selectedType && (
          <input type="hidden" value={selectedType} {...register("leadType")} />
        )}
      </form>

      {/* Confidentiality note */}
      <div className="mt-6 pt-4 border-t border-border-subtle">
        <p className="text-xs text-text-muted flex items-center justify-center gap-1.5 text-center leading-relaxed">
          <Shield className="h-3.5 w-3.5 shrink-0" />
          All submissions are treated with strict confidentiality. Your
          information will never be shared without your explicit consent.
        </p>
      </div>
    </Card>
  );
}
