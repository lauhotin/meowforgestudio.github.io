import type { Metadata } from "next";
import "./globals.css";

const socialImage = {
  url: "/nullstride-social.jpg",
  width: 1670,
  height: 941,
  alt: "NULLSTRIDE cover featuring the silver-haired heroine and her glowing pink blade",
};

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
    alternateLocale: ["zh_HK", "zh_TW", "zh_CN"],
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "NULLSTRIDE / 零域之痕 — Meomi Forge Studio",
    description: "Precision sword combat. High-speed parkour. Enter the Null Zone.",
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
