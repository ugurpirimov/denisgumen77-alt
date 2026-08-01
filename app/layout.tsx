import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GIA - профессиональная тату-платформа",
  description: "Магазин профессиональных товаров и платформа для тату-индустрии.",
  openGraph: {
    title: "GIA - профессиональная тату-платформа",
    description: "Профессиональные товары для тату-индустрии.",
    images: [{ url: "/og.png", width: 1734, height: 920, alt: "GIA - профессиональные товары для тату-индустрии" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
