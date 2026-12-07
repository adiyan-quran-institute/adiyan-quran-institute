import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Adiyan Quran Institute | Your Journey to the Quran Starts Here",
  description: "Learn the Quran online with qualified male and female teachers. One-to-one classes for children, teens and adults worldwide.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
