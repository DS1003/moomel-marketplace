'use client';

import { Heart, ShoppingBag, Eye } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ProductCardProps {
    id: number | string;
    name: string;
    price: string;
    description?: string;
    image: string;
    category: string;
    label?: string;
}

export default function ProductCard({ id, name, price, description, image, category, label }: ProductCardProps) {
    return (
        <div className="group cursor-pointer flex flex-col h-full">
            <div className="relative aspect-[3/4] bg-[#F5F5F4] rounded-[1.5rem] overflow-hidden mb-4">
                {/* Badge */}
                {label && (
                    <span className={`absolute top-4 left-4 px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded-full z-10 shadow-sm ${label === 'HOT' ? 'bg-[#BE123C] text-white' : 'bg-white text-[#54361F]'
                        }`}>
                        {label}
                    </span>
                )}

                {/* Actions (Floating) */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 translate-x-12 group-hover:translate-x-0 transition-transform duration-300 ease-out">
                    <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#54361F] hover:bg-[#54361F] hover:text-white transition-colors shadow-lg">
                        <Heart size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-[#54361F] hover:bg-[#54361F] hover:text-white transition-colors shadow-lg delay-75">
                        <Eye size={18} />
                    </button>
                </div>

                {/* Image */}
                <Image
                    src={image}
                    alt={name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />

                {/* Quick Add Overlay */}
                <div className="absolute inset-x-4 bottom-4 translate-y-full group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                    <button className="w-full bg-white/95 backdrop-blur-md text-[#54361F] py-3.5 rounded-xl font-bold text-sm tracking-wide hover:bg-[#54361F] hover:text-white transition-colors shadow-lg border border-white/20">
                        Ajouter au Panier
                    </button>
                </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-1 px-1">
                <p className="text-[10px] text-[#A8A29E] font-bold uppercase tracking-widest">{category}</p>
                <Link href={`/shop/${id}`}>
                    <h3 className="font-serif text-lg leading-tight text-[#292524] group-hover:text-[#B88636] transition-colors">{name}</h3>
                </Link>
                <div className="flex justify-between items-center mt-1">
                    <span className="font-medium text-[#54361F]">{price}</span>
                    {/* Rating dots or mini visual */}
                    <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="w-1 h-1 rounded-full bg-[#D9B87D]" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
