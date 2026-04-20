'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';

export default function FAQPage() {
    const faqs = [
        { q: "Quels sont les délais de livraison ?", a: "Nous livrons généralement sous 24h à 48h à Dakar, et 3 à 5 jours pour les régions." },
        { q: "Les produits sont-ils vraiment naturels ?", a: "Oui, tous nos vendeurs partenaires s'engagent à respecter notre charte '100% Naturel & Authentique'." },
        { q: "Puis-je retourner un produit ?", a: "Vous disposez de 15 jours après réception pour retourner un produit non ouvert dans son emballage d'origine." },
        { q: "Quels moyens de paiement acceptez-vous ?", a: "Nous acceptons Orange Money, Wave, carte bancaire et le paiement à la livraison (Dakar uniquement)." }
    ];

    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16 space-y-4"
                >
                    <Badge variant="secondary" className="mb-2">Support</Badge>
                    <h1 className="text-4xl font-serif font-bold text-foreground">Questions Fréquentes</h1>
                </motion.div>

                <div className="space-y-6">
                    {faqs.map((faq, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="border-border/50">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-bold text-foreground mb-2">{faq.q}</h3>
                                    <p className="text-muted-foreground">{faq.a}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
