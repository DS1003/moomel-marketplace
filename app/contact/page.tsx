'use client';

import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <Badge variant="gold" className="mb-2">Contact</Badge>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Parlons de vous</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                        Une question, un partenariat ou simplement envie de dire bonjour ? Nous sommes là pour vous.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="space-y-8"
                    >
                        <div className="bg-secondary/30 p-8 rounded-[2.5rem] space-y-6">
                            <h3 className="font-serif font-bold text-2xl text-foreground">Informations</h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center text-primary">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-foreground">Notre Siège</p>
                                        <p className="text-muted-foreground">Sacré Cœur 3, Dakar, Sénégal</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center text-primary">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-foreground">Email</p>
                                        <p className="text-muted-foreground">hello@moomel.sn</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-background flex items-center justify-center text-primary">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-foreground">Téléphone</p>
                                        <p className="text-muted-foreground">+221 33 800 00 00</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-primary/5 p-8 rounded-[2.5rem] border border-primary/10">
                            <h3 className="font-serif font-bold text-2xl text-primary mb-2">Devenir Partenaire ?</h3>
                            <p className="text-muted-foreground mb-4">
                                Vous êtes un artisan local et souhaitez vendre sur Moomel ?
                            </p>
                            <Button variant="outline" className="w-full bg-white text-primary border-primary/20 hover:bg-primary hover:text-white">
                                Rejoindre la Marketplace
                            </Button>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-card p-8 rounded-[2.5rem] border border-border shadow-sm"
                    >
                        <h3 className="font-serif font-bold text-2xl text-foreground mb-6">Envoyez-nous un message</h3>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Nom complet</label>
                                <Input placeholder="Votre nom" className="bg-secondary/50 border-transparent focus:bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Email</label>
                                <Input type="email" placeholder="votre@email.com" className="bg-secondary/50 border-transparent focus:bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Sujet</label>
                                <Input placeholder="Comment pouvons-nous vous aider ?" className="bg-secondary/50 border-transparent focus:bg-background" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground">Message</label>
                                <textarea
                                    className="w-full min-h-[150px] rounded-2xl border border-transparent bg-secondary/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 focus:bg-background transition-all"
                                    placeholder="Votre message..."
                                />
                            </div>
                            <Button size="lg" className="w-full font-bold">Envoyer le message</Button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
