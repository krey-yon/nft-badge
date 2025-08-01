"use client";
import { EventCard } from "@/components/eventCard";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-main relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 mask-gradient opacity-30"></div>

      {/* Inverted Header Section */}
      <header className="inverted-section relative z-10">
        <div className="max-w-7xl mx-auto p-6">
          <div className="flex justify-between items-center">
            <div className="mask-corner-cut bg-cream-bg/10 p-4 backdrop-blur-sm">
              <h1 className="text-2xl font-bold text-cream-bg">POAP</h1>
              <p className="text-sm text-cream-bg/80">
                Proof of Attendance Protocol
              </p>
            </div>
            <ConnectButton />
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cream-bg/5 mask-corner-cut transform rotate-45 translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-cream-bg/5 rounded-full transform -translate-x-12 translate-y-12"></div>
      </header>

      {/* Main Content with Glass Sections */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-lg mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 relative">
            <div className="glass-morphism p-8 mask-corner-cut floating-element">
              <h2 className="text-3xl font-bold text-dark-accent mb-4 relative">
                <span className="relative z-10">Claim Your Event Badge</span>
                <div className="absolute inset-0 bg-gradient-mask opacity-30 rounded-lg"></div>
              </h2>
              <p className="text-muted-foreground">
                Commemorate your attendance with a unique NFT badge featuring
                modern design and masking effects
              </p>
            </div>
          </div>

          <EventCard  />
        </div>
        {/* Floating Decorative Elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-warm-primary/10 mask-corner-cut floating-element"></div>
        <div className="absolute bottom-20 right-10 w-20 h-20 bg-dark-accent/10 rounded-full floating-element"></div>
      </main>
    </div>
  );
}
