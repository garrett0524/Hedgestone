import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sell Your Business",
  description:
    "Confidential business sale advisory. Get an accurate valuation, find qualified buyers, and close on your terms with Hedgestone Business Advisors.",
  openGraph: {
    title: "Sell Your Business | Hedgestone Business Advisors",
    description:
      "Confidential business sale advisory. Accurate valuations, qualified buyer outreach, and expert negotiation.",
  },
};

export default function SellersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
