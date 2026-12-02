import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "우여니 에이전시",
  description: "융융 디렉터가 AI 크루를 호출해 숏폼 대본부터 Astra 프롬프트까지 한 번에 정리합니다.",
  manifest: "/manifest.json",
  applicationName: "우여니 에이전시",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "우여니 에이전시" },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0E15",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
