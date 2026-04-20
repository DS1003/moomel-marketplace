'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function BrandsPage() {
    const brands = [
        { name: 'BioSénégal', category: 'Soins Visage', image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?q=80&w=1587' },
        { name: 'Karité Zen', category: 'Hydratation', image: 'https://images.unsplash.com/photo-1544171017-c4bf8b387799?q=80&w=1974' },
        { name: 'Essence Pure', category: 'Huiles Essentielles', image: 'https://images.unsplash.com/photo-1611091758858-a92c483ea46d?q=80&w=1974' },
        { name: 'Natura Africa', category: 'Capillaire', image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=1974' },
        { name: 'Savons d\'Or', category: 'Bain & Douche', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053' },
        { name: 'Teranga Beauty', category: 'Maquillage', image: 'https://images.unsplash.com/photo-1564277771-3829899f183b?q=80&w=1587' },
    ];

    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <Badge variant="gold" className="mb-2">Nos Partenaires</Badge>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Marques Officielles</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Découvrez les artisans et créateurs qui font l'excellence de la cosmétique africaine.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {brands.map((brand, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="hover:shadow-lg transition-all cursor-pointer group overflow-hidden border-border/50">
                                <CardContent className="p-0 relative aspect-[4/3]">
                                    <Image
                                        src={brand.image}
                                        alt={brand.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-6 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <h3 className="text-2xl font-serif font-bold text-white mb-2">{brand.name}</h3>
                                        <p className="text-white/80">{brand.category}</p>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 group-hover:opacity-0 transition-opacity">
                                        <h3 className="text-xl font-serif font-bold text-white">{brand.name}</h3>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
