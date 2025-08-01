import { Calendar, Check, MapPin } from "lucide-react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import Image from "next/image";

export const EventCard = ({ isClaimed = false }) => {
  return (
    <Card className="w-full max-w-md mx-auto glass-morphism mask-corner-cut p-8 shadow-elevated floating-element">
      <div className="space-y-6">
        {/* Event Title */}
        <div className="text-center space-y-2">
          <Badge variant="secondary" className="bg-warm-primary/20 text-dark-accent border-warm-primary/40 mask-gradient">
            POAP Event
          </Badge>
          <h1 className="text-2xl font-bold text-dark-accent relative">
            <span className="relative z-10">Web3 Conference 2024</span>
            <div className="absolute inset-0 bg-gradient-mask opacity-50 rounded-lg"></div>
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              March 15, 2024
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              San Francisco
            </div>
          </div>
        </div>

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
            {/* /> */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark-accent/20 to-transparent rounded-2xl"></div>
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
        <div className="text-center">
          {isClaimed ? (
            <Button 
              variant="secondary" 
              size="lg" 
              disabled 
              className="w-full gap-2"
            >
              <Check className="w-5 h-5" />
              Already Claimed
            </Button>
          ) : (
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full gap-2"
            >
              Claim Your Badge
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
};