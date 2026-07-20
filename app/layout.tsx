import type { Metadata } from "next";
import "./globals.css";
import "./overrides.css";
import "./module.css";
import "./workspace.css";
import "./dashboards.css";
import "./feedback.css";
import "./login.css";

export const metadata: Metadata = {
  title: "PeoplePulse — AI HR Copilot",
  description: "A thoughtful operating system for people teams."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
