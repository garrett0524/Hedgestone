import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buy a Business",
  description:
    "Find and acquire the right business with Hedgestone. Deal sourcing, screening, financial analysis, and close support from experienced operators.",
  openGraph: {
    title: "Buy a Business | Hedgestone Business Advisors",
    description:
      "Acquisition advisory from experienced operators. Off-market deal sourcing, diligence support, and negotiation.",
  },
};

export default function BuyersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
