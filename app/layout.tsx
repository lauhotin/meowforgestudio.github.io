import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://meomiforgestudio.netlify.app"),
  title: "Meomi Forge Studio — NULLSTRIDE",
  description: "Meomi Forge Studio / 喵米遊戲工坊. Discover NULLSTRIDE / 零域之痕, a fast-paced sci-fi action platformer with precision sword combat and fluid parkour.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "NULLSTRIDE / 零域之痕 — Meomi Forge Studio",
    description: "Precision sword combat. High-speed parkour. Enter the Null Zone. 精準劍術、高速跑酷，踏入神秘零域。",
    url: "/",
    locale: "en_US",
    alternateLocale: ["zh_TW"],
    images: [{ url: "/og.png", width: 1672, height: 941, alt: "NULLSTRIDE / 零域之痕 — new character key art" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "NULLSTRIDE / 零域之痕 — Meomi Forge Studio",
    description: "Precision sword combat. High-speed parkour. Enter the Null Zone.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
