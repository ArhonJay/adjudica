import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { Providers } from "@/components/Providers";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adjudica - Enhanced Dispute Resolution for Polymarket",
  description: "AI-powered dispute resolution system with dual-engine architecture for Polymarket. Powered by community intelligence and guaranteed capital availability.",
  keywords: ["polymarket", "dispute resolution", "blockchain", "AI", "web3", "DeFi"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${poppins.variable} antialiased`}>
        <Providers>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col ml-56">
              <TopBar />
              <main className="flex-1 overflow-auto mt-14">{children}</main>
            </div>
          </div>
        </Providers>
      </body>
    </html>
  );
}
