"use client"

import Image from "next/image"
import { Heart, ShoppingCart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export interface ProductCardProps {
    id: string | number
    name: string
    price: string
    image: string
    category: string
    shopName?: string
    label?: string
    className?: string
}

export function ProductCard({
    id,
    name,
    price,
    image,
    category,
    shopName,
    label,
    className,
}: ProductCardProps) {
    return (
        <div className={cn("group relative flex flex-col transition-all duration-500", className)}>
            {/* Image Container - Refined Minimalism */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-secondary/30">
                {label && (
                    <div className="absolute left-4 top-4 z-20">
                        <Badge className="bg-white/80 backdrop-blur-md text-foreground border-none text-[10px] font-medium tracking-wider px-3 py-1 shadow-sm">
                            {label}
                        </Badge>
                    </div>
                )}

                {/* Wishlist Button - Refined */}
                <button className="absolute right-4 top-4 z-20 rounded-full bg-white/60 p-2.5 text-foreground/40 backdrop-blur-md transition-all hover:bg-white hover:text-foreground opacity-0 group-hover:opacity-100 duration-300">
                    <Heart size={16} strokeWidth={1.5} />
                </button>

                <Image
                    src={image}
                    alt={name}
                    fill
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Action Overlay - Bottom Slide Up */}
                <div className="absolute inset-x-4 bottom-4 z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    <Button className="w-full bg-background/90 backdrop-blur-md text-foreground rounded-lg h-10 text-[11px] font-medium tracking-wide shadow-sm hover:bg-foreground hover:text-background transition-colors duration-300">
                        Quick View
                    </Button>
                </div>
            </div>

            {/* Details - Refined Hierarchy */}
            <div className="flex flex-col gap-1 mt-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-[0.1em] text-muted-foreground font-medium">{category}</span>
                        {shopName && (
                            <span className="text-[9px] uppercase tracking-[0.1em] text-primary/60 font-medium border-l border-border pl-2">{shopName}</span>
                        )}
                    </div>
                </div>
                <h3 className="text-[15px] font-medium text-foreground line-clamp-1 leading-snug">{name}</h3>
                <p className="text-[14px] text-muted-foreground font-light">{price}</p>
            </div>
        </div>
    )
}
