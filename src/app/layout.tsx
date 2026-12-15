import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "CodeScope — Make code click",
  description: "Learn Java one meaningful step at a time.",
};
export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
