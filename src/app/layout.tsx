import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Archivo } from "next/font/google";



export const metadata: Metadata = {
  title: 'الشهم الگروب | منتجات غذائية وترفيه في بغداد',
  description: 'شركة الشهم الگروب في بغداد، رائدة في توريد المنتجات الغذائية والترفيه والسكائر والاراكيل بأفضل الجودة والأسعار.',
  openGraph: {
    "title": "الشهم الگروب | تجارة المواد الغذائية",
    "description": "وجهتكم الأولى للمنتجات الغذائية والترفيه في بغداد",
    "siteName": "الشهم الگروب"
  },
};

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${archivo.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
