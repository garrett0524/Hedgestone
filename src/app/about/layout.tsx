import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the principals behind Hedgestone Business Advisors. 51+ years of combined entrepreneurial experience in sales, marketing, operations, and brokerage.",
  openGraph: {
    title: "About | Hedgestone Business Advisors",
    description:
      "Operators advising operators. 51+ years combined experience across sales, marketing, operations, and business brokerage.",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
