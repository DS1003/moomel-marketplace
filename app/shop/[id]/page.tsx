'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingCart, Heart, Share2, Plus, Minus } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ProductDetailPage() {
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState<'desc' | 'ingredients' | 'reviews'>('desc');

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
                {/* Product Gallery */}
                <div className="flex flex-col gap-4">
                    <div className="relative aspect-square rounded-[2.5rem] overflow-hidden bg-white shadow-sm border border-input">
                        <Image
                            src="https://images.unsplash.com/photo-1601049541289-9b1b7abe19b6?q=80&w=1974"
                            alt="Product"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden border-2 border-transparent hover:border-primary cursor-pointer transition-all">
                                <Image
                                    src="https://images.unsplash.com/photo-1601049541289-9b1b7abe19b6?q=80&w=1974"
                                    alt="Thumb"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col gap-8">
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                            <Badge variant="gold" className="uppercase tracking-widest text-[10px] font-bold">
                                Favori de la Communauté
                            </Badge>
                            <div className="flex gap-2">
                                <Button variant="outline" size="icon" className="rounded-full"><Heart size={20} /></Button>
                                <Button variant="outline" size="icon" className="rounded-full"><Share2 size={20} /></Button>
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight">Huile de Baobab Pure Certifiée Bio</h1>
                        <div className="flex items-center gap-4">
                            <div className="flex text-yellow-500">
                                <Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" /><Star size={18} fill="currentColor" />
                            </div>
                            <span className="text-sm font-medium text-muted-foreground">(128 avis vérifiés)</span>
                        </div>
                        <p className="text-3xl font-bold text-primary">12.500 FCFA</p>
                    </div>

                    <p className="text-muted-foreground text-lg leading-relaxed">
                        Extraite à froid des graines du fruit du baobab, cette huile rare est un véritable concentré de bienfaits pour la peau. Riche en vitamines A, D, E et F, elle nourrit intensément, régénère et assouplit les peaux les plus sèches.
                    </p>

                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center bg-secondary rounded-full p-1 border border-input w-32 justify-between">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="rounded-full hover:bg-background"
                                >
                                    <Minus size={18} />
                                </Button>
                                <span className="font-bold text-lg">{quantity}</span>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="rounded-full hover:bg-background"
                                >
                                    <Plus size={18} />
                                </Button>
                            </div>
                            <Button size="lg" className="flex-grow flex items-center justify-center gap-3 py-6 text-lg rounded-full">
                                <ShoppingCart size={22} /> Ajouter au panier
                            </Button>
                        </div>
                    </div>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-border">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="w-10 h-10 flex items-center justify-center bg-green-50 text-green-600 rounded-xl"><ShieldCheck size={20} /></div>
                            <span>Qualité Certifiée</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-600 rounded-xl"><Truck size={20} /></div>
                            <span>Livraison Directe</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <div className="w-10 h-10 flex items-center justify-center bg-orange-50 text-orange-600 rounded-xl"><RefreshCw size={20} /></div>
                            <span>Support Artisanal</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs / Detailed Info */}
            <div className="border-t border-border pt-16">
                <div className="flex gap-12 border-b border-border mb-10 overflow-x-auto no-scrollbar">
                    {[
                        { id: 'desc', label: 'Description' },
                        { id: 'ingredients', label: 'Ingrédients' },
                        { id: 'reviews', label: 'Avis Clients' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`pb-4 text-lg font-serif font-bold relative transition-all whitespace-nowrap ${activeTab === tab.id ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}`}
                        >
                            {tab.label}
                            {activeTab === tab.id && (
                                <motion.div layoutId="tabActive" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-full" />
                            )}
                        </button>
                    ))}
                </div>

                <div className="max-w-4xl">
                    {activeTab === 'desc' && (
                        <div className="prose prose-lg prose-neutral dark:prose-invert">
                            <p>
                                L'huile de baobab est extraite des graines contenues dans le fruit du baobab, cet arbre majestueux emblématique de la savane africaine. Notre huile est pressée à froid de manière artisanale au Sénégal, préservant ainsi toute sa richesse biochimique.
                            </p>
                            <h3>Pourquoi l'utiliser ?</h3>
                            <ul>
                                <li><strong>Anti-âge naturel :</strong> Riche en antioxydants, elle lutte contre les radicaux libres responsables du vieillissement cutané.</li>
                                <li><strong>Hydratation profonde :</strong> Elle pénètre rapidement sans laisser de film gras, idéale pour les peaux sèches et déshydratées.</li>
                                <li><strong>Cicatrisante :</strong> Excellente pour apaiser les coups de soleil, réduire les vergetures et favoriser la régénération des tissus.</li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
