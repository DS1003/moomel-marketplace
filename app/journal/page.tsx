'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, User } from 'lucide-react';

export default function JournalPage() {
    const posts = [
        {
            title: "Les bienfaits secrets du Beurre de Karité",
            excerpt: "Découvrez pourquoi cet ingrédient ancestral est indispensable dans votre routine beauté quotidienne.",
            category: "Soins",
            author: "Aminata Diallo",
            date: "12 Fév 2026",
            image: "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=1974"
        },
        {
            title: "Routine Matinale : 5 étapes pour une peau éclatante",
            excerpt: "Guide complet pour réveiller votre peau avec des produits 100% naturels.",
            category: "Conseils",
            author: "Sophie Diop",
            date: "08 Fév 2026",
            image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887"
        },
        {
            title: "Interview : La fondatrice de BioSénégal",
            excerpt: "Rencontre avec une passionnée qui révolutionne l'industrie cosmétique locale.",
            category: "Interview",
            author: "Moomel Team",
            date: "01 Fév 2026",
            image: "https://images.unsplash.com/photo-1544171017-c4bf8b387799?q=80&w=2000"
        }
    ];

    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <Badge variant="gold" className="mb-2">Le Blog</Badge>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Journal Moomel</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Inspirations, conseils et histoires autour de la beauté naturelle.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className="hover:shadow-lg transition-all h-full flex flex-col border-border/50 group cursor-pointer">
                                <div className="relative aspect-video overflow-hidden rounded-t-[2rem]">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-4 left-4">
                                        <Badge className="bg-white/90 text-foreground hover:bg-white">{post.category}</Badge>
                                    </div>
                                </div>
                                <CardContent className="p-6 flex flex-col gap-4 flex-grow">
                                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                        <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                                        <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
                                    </div>
                                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                    <div className="mt-auto pt-4">
                                        <Button variant="link" className="p-0 h-auto font-bold text-primary">Lire l'article</Button>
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
