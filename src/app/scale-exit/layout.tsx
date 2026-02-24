import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scale & Exit Advisory",
  description:
    "Build your business value before selling. Growth advisory, operations improvements, and exit planning from Hedgestone Business Advisors.",
  openGraph: {
    title: "Scale & Exit Advisory | Hedgestone Business Advisors",
    description:
      "Build value before you sell. Growth strategy, operations optimization, and strategic exit planning.",
  },
};

export default function ScaleExitLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
