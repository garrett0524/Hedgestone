import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a confidential conversation with Hedgestone Business Advisors. Business valuations, exit planning, acquisitions, and growth advisory.",
  openGraph: {
    title: "Contact | Hedgestone Business Advisors",
    description:
      "Get in touch for confidential business advisory. Valuations, exit planning, acquisitions, and growth strategy.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
