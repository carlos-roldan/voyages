import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Star } from "lucide-react";

export interface CruiseCardProps {
  destination: string;
  region: string;
  duration: string;
  price: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function CruiseCard({
  destination,
  region,
  duration,
  price,
  rating,
  reviewCount,
  badge,
  imageSrc,
  imageAlt,
}: CruiseCardProps) {
  return (
    <Card className="group overflow-hidden border-border transition-shadow hover:shadow-lg">
      {/* Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-200">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt ?? destination}
            fill
            unoptimized
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sky-100 to-sky-200">
            <MapPin className="h-10 w-10 text-sky-400" />
          </div>
        )}
        {badge && (
          <Badge className="absolute left-3 top-3 bg-sky-500 text-white hover:bg-sky-500">
            {badge}
          </Badge>
        )}
      </div>

      <CardContent className="p-4">
        {/* Location */}
        <div className="mb-1 flex items-center gap-1 text-xs text-slate-500">
          <MapPin className="h-3 w-3" />
          {region}
        </div>

        {/* Title */}
        <h3 className="mb-2 text-base font-semibold text-slate-900 leading-snug">
          {destination}
        </h3>

        {/* Meta */}
        <div className="mb-4 flex items-center gap-4 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {duration}
          </span>
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5 fill-sky-400 text-sky-400" />
            {rating.toFixed(1)}
            <span className="text-slate-400">({reviewCount})</span>
          </span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400">from</span>
            <p className="text-xl font-bold text-slate-900">
              ${price.toLocaleString()}
            </p>
          </div>
          <Button size="sm" className="bg-sky-500 text-white hover:bg-sky-600">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
