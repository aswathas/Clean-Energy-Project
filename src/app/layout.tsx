import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clean & Green Energy Portfolio | Aswath AS",
  description: "Exploring renewable energy systems: Tidal, Biomass Biogas, and Geothermal power solutions",
};

const navItems = [
  { href: "/", label: "Overview" },
  { href: "/activity1", label: "Tidal Power" },
  { href: "/activity2", label: "Biomass Biogas" },
  { href: "/activity3", label: "Geothermal" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="min-h-screen bg-[var(--background)] flex">
          {/* Sidebar Navigation */}
          <aside className="hidden lg:flex flex-col w-72 bg-[var(--surface)]/30 backdrop-blur-xl border-r border-[var(--border)] fixed left-0 top-0 h-full">
            <div className="p-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h1 className="text-2xl font-bold text-[var(--foreground)] tracking-tight">
                    Clean Energy
                  </h1>
                  <p className="text-sm text-[var(--secondary)]">
                    Renewable Energy Portfolio
                  </p>
                </div>
                
                <div className="pt-4 border-t border-[var(--border)]">
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-[var(--foreground)]">Aswath AS</p>
                    <p className="text-[var(--secondary)]">RA2311050010060</p>
                    <p className="text-[var(--secondary)]">AR1 Section</p>
                  </div>
                </div>
              </div>
            </div>
            
            <nav className="flex-1 px-6">
              <div className="space-y-1">
                {navItems.map((item, index) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-3 px-4 py-3 text-sm font-medium text-[var(--secondary)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] rounded-xl transition-all duration-200 group active:scale-[0.98]"
                  >
                    <div className={`w-2 h-2 rounded-full transition-all duration-200 group-hover:scale-125 ${
                      index === 0 ? 'bg-purple-500' :
                      index === 1 ? 'bg-blue-500' :
                      index === 2 ? 'bg-green-500' :
                      'bg-red-500'
                    }`}></div>
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </nav>
            
            <div className="p-6 border-t border-[var(--border)]">
              <div className="text-xs text-[var(--secondary)] space-y-1">
                <p>Clean and Green Energy</p>
                <p>System Architecture Portfolio</p>
              </div>
            </div>
          </aside>
          
          {/* Main Content Area */}
          <div className="flex-1 lg:ml-72">
            {/* Mobile Header - Only visible on mobile */}
            <header className="lg:hidden sticky top-0 z-50 bg-[var(--background)]/90 backdrop-blur-xl border-b border-[var(--border)]">
              <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                  <h1 className="text-xl font-semibold text-[var(--foreground)]">
                    Clean Energy
                  </h1>
                  <div className="text-sm text-[var(--secondary)]">
                    Aswath AS
                  </div>
                </div>
              </div>
            </header>
            
            {/* Page Content */}
            <main className="px-6 py-8 lg:py-12">
              {children}
            </main>
          </div>
          
          {/* Mobile Navigation */}
          <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-[var(--background)]/90 backdrop-blur-xl border-t border-[var(--border)] z-50">
            <nav className="flex items-center justify-around py-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex flex-col items-center py-2 px-3 text-xs font-medium text-[var(--secondary)] hover:text-[var(--foreground)] transition-colors active:scale-95"
                >
                  <div className={`w-2 h-2 rounded-full mb-1 ${
                    index === 0 ? 'bg-purple-500' :
                    index === 1 ? 'bg-blue-500' :
                    index === 2 ? 'bg-green-500' :
                    'bg-red-500'
                  }`}></div>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </body>
    </html>
  );
}
