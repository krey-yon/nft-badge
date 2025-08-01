"use client";
import {
  Calendar,
  Check,
  MapPin,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import Image from "next/image";
import { useContract } from "@/hooks/useContract";
import { useState, useEffect } from "react";
import { useAccount } from "wagmi";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export const EventCard = () => {
  const {
    claimBadge,
    getRemainingSupply,
    getTotalSupply,
    getMaxSupply,
    checkHasClaimed
  } = useContract();
  const { address, isConnected } = useAccount()

  const [loading, setLoading] = useState(false);
  const [hasClaimed, setHasClaimed] = useState(false);
  const [message, setMessage] = useState("");
  // const [checkingStatus, setCheckingStatus] = useState(false);

  const [stats, setStats] = useState({
    remaining: 0,
    total: 0,
    max: 500,
  });

  // Load contract data
  useEffect(() => {
    const loadStats = async () => {
      if (isConnected) {
        try {
          const [remaining, total, max] = await Promise.all([
            getRemainingSupply(),
            getTotalSupply(),
            getMaxSupply(),
          ]);
          const data = await checkHasClaimed();
          setStats({ remaining, total, max });
          setHasClaimed(data)
        } catch (error) {
          console.error("Error loading stats:", error);
        }
      }
    };

    loadStats();
  }, [isConnected, getRemainingSupply, getTotalSupply, getMaxSupply,checkHasClaimed]);

  // Load user data when connected
  // useEffect(() => {
  //   if (isConnected) {
  //     loadUserData();
  //   } else {
  //     setHasClaimed(false);
  //     setMessage("");
  //   }
  // }, [isConnected, address]);

  // const loadUserData = async () => {
  //   setCheckingStatus(true);
  //   try {
  //     const [claimed, remaining, total] = await Promise.all([
  //       checkHasClaimed(),
  //       getRemainingSupply(),
  //       getTotalSupply(),
  //     ]);

  //     setHasClaimed(claimed);
  //     setRemainingSupply(remaining);
  //     setTotalSupply(total);
  //     setMessage("");
  //   } catch (error) {
  //     console.error("Error loading user data:", error);
  //     setMessage("❌ Error loading badge status");
  //   } finally {
  //     setCheckingStatus(false);
  //   }
  // };

  const handleClaimBadge = async () => {
    setLoading(true);
    setMessage("");

    try {
      const result = await claimBadge();
      if (result.success) {
        setMessage(`🎉 Badge claimed! TX: ${result.txHash?.slice(0, 10)}...`);
        // await loadUserData(); // Refresh data
      } else {
        setMessage(`❌ ${result.error}`);
      }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      setMessage(`❌ ${error.message}`);
    }

    setLoading(false);
  };

  const renderClaimButton = () => {
    if (!isConnected) {
      return (
        <div className="flex justify-center items-center">
          <ConnectButton />
        </div>
      );
    }

    // if (checkingStatus) {
    //   return (
    //     <Button variant="secondary" size="lg" disabled className="w-full gap-2">
    //       <Loader2 className="w-5 h-5 animate-spin" />
    //       Checking Status...
    //     </Button>
    //   );
    // }

    if (hasClaimed) {
      return (
        <Button variant="secondary" size="lg" disabled className="w-full gap-2">
          <Check className="w-5 h-5" />
          Already Claimed
        </Button>
      );
    }

    if (stats.total === 0) {
      return (
        <Button variant="secondary" size="lg" disabled className="w-full gap-2">
          <AlertCircle className="w-5 h-5" />
          All Badges Claimed
        </Button>
      );
    }

    return (
      <Button
        onClick={handleClaimBadge}
        variant="secondary"
        size="lg"
        className="w-full gap-2"
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Claiming...
          </>
        ) : (
          <>🎖️ Claim Your Badge</>
        )}
      </Button>
    );
  };

  return (
    <Card className="w-full max-w-md mx-auto glass-morphism mask-corner-cut p-8 shadow-elevated floating-element">
      <div className="space-y-6">
        {/* Event Title */}
        <div className="text-center space-y-2">
          <Badge
            variant="secondary"
            className="bg-warm-primary/20 text-dark-accent border-warm-primary/40 mask-gradient"
          >
            POAP Event
          </Badge>
          <h1 className="text-2xl font-bold text-dark-accent relative">
            <span className="relative z-10">Web3 Conference 2025</span>
            <div className="absolute inset-0 bg-gradient-mask opacity-50 rounded-lg"></div>
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              March 15, 2025
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              San Francisco
            </div>
          </div>
        </div>

        {/* Connection Status */}
        {isConnected && (
          <div className="text-center text-sm text-muted-foreground">
            <p>
              Connected: {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
          </div>
        )}

        {/* Badge Supply Info */}
        {isConnected && (
          <div className="bg-cream-bg/10 p-4 rounded-lg mask-corner-cut">
            <div className="flex justify-between text-sm">
              <span>Badges Claimed:</span>
              <span className="font-semibold">{stats.total}/500</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Remaining:</span>
              <span className="font-semibold">{stats.remaining}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Your Status:</span>
              <span
                className={`font-semibold ${
                  hasClaimed ? "text-green-600" : "text-orange-600"
                }`}
              >
                {hasClaimed ? "✅ Claimed" : "⏳ Available"}
              </span>
            </div>
          </div>
        )}

        {/* NFT Badge Preview with Advanced Masking */}
        <div className="relative">
          <div className="w-48 h-48 mx-auto relative group">
            <div className="absolute inset-0 bg-gradient-inverted rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
            <Image
              src="/poap-nft.png"
              alt="POAP NFT Badge"
              width={192}
              height={192}
              className="relative w-full h-full object-cover rounded-2xl border border-warm-primary/30 shadow-elevated mask-corner-cut"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-accent/20 to-transparent rounded-2xl"></div>

            {/* Claimed Overlay */}
            {hasClaimed && (
              <div className="absolute inset-0 bg-green-500/20 rounded-2xl flex items-center justify-center">
                <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  CLAIMED
                </div>
              </div>
            )}
          </div>
          <div className="text-center mt-4">
            <h3 className="text-lg font-semibold text-dark-accent">
              Attendance Badge
            </h3>
            <p className="text-sm text-muted-foreground">
              Proof of Attendance Protocol NFT
            </p>
          </div>
        </div>

        {/* Claim Button */}
        <div className="text-center space-y-3">
          {renderClaimButton()}

          {/* Status Message */}
          {message && (
            <div
              className={`p-3 rounded-lg text-sm ${
                message.includes("🎉") || message.includes("✅")
                  ? "bg-green-50 text-green-800 border border-green-200"
                  : "bg-red-50 text-red-800 border border-red-200"
              }`}
            >
              <p>{message}</p>
            </div>
          )}
        </div>

        {/* Contract Info */}
        {isConnected && (
          <div className="text-center text-xs text-muted-foreground">
            <p>Contract: 0x7E33...1cCB</p>
          </div>
        )}
      </div>
    </Card>
  );
};
