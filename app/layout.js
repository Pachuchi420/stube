import { Bricolage_Grotesque, Caveat } from "next/font/google";
import "./globals.css";
const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--sans" });
const hand = Caveat({ subsets: ["latin"], variable: "--hand" });
export const metadata = {
  title: "Stube — your third space",
  description: "A student hangout, study & co-work space. One subscription instead of five coffees.",
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#fff4e0" };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${hand.variable}`}>{children}</body>
    </html>
  );
}
