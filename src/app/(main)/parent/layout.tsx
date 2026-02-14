import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Parent Resources",
  description: "Access resources and guides for parents to support their child's career discovery journey.",
};

export default function ParentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
