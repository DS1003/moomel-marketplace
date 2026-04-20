'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function CollectionsPage() {
    const collections = [
        { name: "Soin du Visage", image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=1974", count: "124 produits", slug: "visage" },
        { name: "Corps & Bain", image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1974", count: "85 produits", slug: "corps" },
        { name: "Cheveux", image: "https://images.unsplash.com/photo-1544171017-c4bf8b387799?q=80&w=1587", count: "64 produits", slug: "cheveux" },
        { name: "Huiles Précieuses", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887", count: "42 produits", slug: "huiles" },
        { name: "Savons Artisanaux", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053", count: "38 produits", slug: "savons" },
        { name: "Coffrets Cadeaux", image: "https://images.unsplash.com/photo-1544171017-c4bf8b387799?q=80&w=1974", count: "15 coffrets", slug: "coffrets" },
    ];

    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <Badge variant="gold" className="mb-2">Magasin</Badge>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Nos Collections</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Explorez nos univers de beauté soigneusement organisés.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {collections.map((col, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link href={`/shop?category=${col.slug}`} className="group block relative h-[400px] rounded-[2rem] overflow-hidden">
                                <Image
                                    src={col.image}
                                    alt={col.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-start justify-end h-1/2">
                                    <h3 className="text-3xl font-serif font-bold text-white mb-2">{col.name}</h3>
                                    <p className="text-white/80 mb-4">{col.count}</p>
                                    <Button size="sm" variant="outline" className="border-white text-white hover:bg-white hover:text-black opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                        Découvrir
                                    </Button>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
