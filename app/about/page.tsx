'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function AboutPage() {
    return (
        <div className="bg-background min-h-screen">
            {/* Hero Section */}
            <div className="relative py-24 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-neutral-900">
                    <Image
                        src="https://images.unsplash.com/photo-1601049541289-9b1b7abe19b6?q=80&w=1974"
                        alt="Background"
                        fill
                        className="object-cover opacity-30"
                    />
                </div>
                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-3xl mx-auto space-y-6"
                    >
                        <Badge variant="glass" className="mb-4">Notre Histoire</Badge>
                        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
                            Célébrer la Beauté Africaine Authentique
                        </h1>
                        <p className="text-lg text-white/80 font-light">
                            Moomel Marketplace est née d'une passion : révéler au monde les trésors cachés de la cosmétique naturelle sénégalaise.
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="py-20 container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative aspect-square rounded-[2.5rem] overflow-hidden"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1556228720-1987594b8d40?q=80&w=2000"
                            alt="Mission"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-serif font-bold text-foreground">Notre Mission</h2>
                        <p className="text-muted-foreground text-lg leading-relaxed">
                            Nous connectons les artisans talentueux du Sénégal avec une clientèle exigeante en quête de naturel et de qualité. Chaque produit sur Moomel raconte une histoire de tradition, de savoir-faire et de respect de la nature.
                        </p>
                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <Card className="bg-secondary/30 border-none">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-2xl text-primary mb-1">100%</h3>
                                    <p className="text-sm font-medium">Naturel & Local</p>
                                </CardContent>
                            </Card>
                            <Card className="bg-secondary/30 border-none">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-2xl text-primary mb-1">50+</h3>
                                    <p className="text-sm font-medium">Artisans Partenaires</p>
                                </CardContent>
                            </Card>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Values */}
            <div className="bg-secondary/30 py-20">
                <div className="container mx-auto px-4 text-center max-w-4xl">
                    <h2 className="text-3xl font-serif font-bold text-foreground mb-12">Nos Valeurs</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: "Authenticité", desc: "Des produits vrais, sans compromis sur la qualité." },
                            { title: "Éthique", desc: "Respect des producteurs et commerce équitable." },
                            { title: "Excellence", desc: "Une sélection rigoureuse pour le meilleur." }
                        ].map((item, i) => (
                            <div key={i} className="bg-background p-8 rounded-3xl shadow-sm">
                                <h3 className="font-serif font-bold text-xl mb-3">{item.title}</h3>
                                <p className="text-muted-foreground">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
