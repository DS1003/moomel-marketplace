'use client';

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const Reveal = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay, ease: [0.19, 1, 0.22, 1] }}
    >
        {children}
    </motion.div>
)

export default function TermsPage() {
    return (
        <div className="bg-[#FBF9F7] min-h-screen pt-40 pb-32">
            {/* Fine Grain Overlay */}
            <div className="fixed inset-0 z-[0] pointer-events-none opacity-[0.015] mix-blend-overlay" style={{ backgroundImage: `url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")` }}></div>

            <div className="container relative z-10 mx-auto px-6 md:px-12 max-w-5xl">
                <Reveal>
                    <div className="flex flex-col items-center text-center mb-24">
                        <Badge variant="outline" className="mb-6 text-primary/60 border-primary/20 bg-white px-6 py-1 tracking-[0.4em] uppercase italic font-black text-[9px]">Légal & Transparence</Badge>
                        <h1 className="font-serif text-5xl md:text-7xl font-light text-neutral-900 mb-8 leading-tight italic">Conditions Générales <br /><span className="not-italic">de Vente</span></h1>
                        <p className="text-neutral-400 text-[11px] font-black uppercase tracking-[0.5em] italic">Dernière mise à jour : Février 2026</p>
                    </div>
                </Reveal>

                <div className="grid gap-16 md:gap-24">
                    {/* Objet */}
                    <Reveal delay={0.1}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">01</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Objet</h2>
                            </div>
                            <p className="text-neutral-500 font-light leading-relaxed text-lg pl-12 border-l border-neutral-100">
                                Les présentes Conditions Générales de Vente (CGV) définissent les modalités et conditions dans lesquelles Moomel (ci-après “la Marketplace”) permet aux utilisateurs (vendeurs et acheteurs) d’utiliser ses services pour acheter et vendre des produits cosmétiques naturels.
                            </p>
                        </section>
                    </Reveal>

                    {/* Definition des parties */}
                    <Reveal delay={0.2}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">02</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Définition des parties</h2>
                            </div>
                            <div className="space-y-10 pl-12 border-l border-neutral-100 italic">
                                <div>
                                    <h3 className="text-neutral-900 font-bold mb-2 uppercase tracking-widest text-[11px]">La Marketplace</h3>
                                    <p className="text-neutral-500 font-light not-italic leading-relaxed">Plateforme facilitant les transactions entre vendeurs et acheteurs.</p>
                                </div>
                                <div>
                                    <h3 className="text-neutral-900 font-bold mb-2 uppercase tracking-widest text-[11px]">Le Vendeur</h3>
                                    <p className="text-neutral-500 font-light not-italic leading-relaxed">Toute personne ou entité inscrite et autorisée à vendre sur la Marketplace.</p>
                                </div>
                                <div>
                                    <h3 className="text-neutral-900 font-bold mb-2 uppercase tracking-widest text-[11px]">L’Acheteur</h3>
                                    <p className="text-neutral-500 font-light not-italic leading-relaxed text-base italic">
                                        "Le client doit être une personne physique disposant de la capacité juridique de contracter et agissant en tant que consommateur, c’est à dire une personne physique qui agit uniquement pour la satisfaction de ses besoins personnels."
                                    </p>
                                </div>
                            </div>
                        </section>
                    </Reveal>

                    {/* Produits et services proposés */}
                    <Reveal delay={0.3}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">03</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Produits & Services</h2>
                            </div>
                            <div className="space-y-6 pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed">
                                <p>La marketplace propose des produits cosmétiques naturels, conformes aux lois en vigueur et aux critères définis par Moomel.</p>
                                <p>En cas de rupture de stock ou d'indisponibilité d’un produit, cela est indiqué sur la fiche produit.</p>
                                <p className="italic font-serif text-xl border-t border-neutral-50 pt-6 mt-6">"La sélection et l’achat d’un produit relèvent de la responsabilité exclusive du client."</p>
                            </div>
                        </section>
                    </Reveal>

                    {/* Prix de vente et frais de livraison */}
                    <Reveal delay={0.4}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">04</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Tarification & Livraison</h2>
                            </div>
                            <div className="space-y-6 pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed">
                                <p>Les prix des produits sont fixés par les vendeurs et affichés en dollars, euros ou francs CFA.</p>
                                <p>La marketplace applique une commission de pourcentage sur chaque transaction, incluse dans le prix payé par l’acheteur.</p>
                                <p>Les frais de livraison sont calculés de manière automatique. Les prix des produits et frais de livraison applicables sont indiqués au client lors de la commande, avant la validation de son panier.</p>
                            </div>
                        </section>
                    </Reveal>

                    {/* Paiement */}
                    <Reveal delay={0.5}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">05</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Paiement Sécurisé</h2>
                            </div>
                            <div className="pl-12 border-l border-neutral-100 space-y-10">
                                <div className="grid md:grid-cols-3 gap-8 text-[11px] font-black uppercase tracking-widest text-neutral-300">
                                    <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-neutral-50 group-hover:border-primary/20 transition-all duration-700">
                                        <span className="text-neutral-900">Cartes Bancaires</span>
                                        <p className="text-[14px] font-light lowercase subpixel-antialiased tracking-normal text-neutral-400 italic">Visa, Mastercard, American Express.</p>
                                    </div>
                                    <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-neutral-50 group-hover:border-primary/20 transition-all duration-700">
                                        <span className="text-neutral-900">Digital</span>
                                        <p className="text-[14px] font-light subpixel-antialiased tracking-normal text-neutral-400 italic">Paypal</p>
                                    </div>
                                    <div className="flex flex-col gap-4 p-6 bg-white rounded-2xl border border-neutral-50 group-hover:border-primary/20 transition-all duration-700">
                                        <span className="text-neutral-900">Local</span>
                                        <p className="text-[14px] font-light subpixel-antialiased tracking-normal text-neutral-400 italic">Espèces à la livraison (Dakar)</p>
                                    </div>
                                </div>
                                <p className="text-neutral-500 font-light leading-relaxed">
                                    Sauf conditions particulières, les factures sont payables à la livraison. En cas de défaut de paiement, la vente sera résiliée de plein droit par le vendeur qui pourra demander la restitution des produits. La marketplace garantit la sécurité des transactions via un prestataire de paiement sécurisé.
                                </p>
                            </div>
                        </section>
                    </Reveal>

                    {/* Livraison detail */}
                    <Reveal delay={0.6}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">06</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Expédition & Suivi</h2>
                            </div>
                            <div className="pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed space-y-6">
                                <p>La livraison est effectuée soit par la remise directe du produit à l'acquéreur, soit par avis de mise à disposition à l’adresse indiquée par le client.</p>
                                <p>Les vendeurs sont responsables de l'expédition des produits, sauf mention contraire. Les délais estimés sont indiqués en fonction de l’option de livraison choisie.</p>
                                <p>Le client peut suivre l'acheminement grâce au numéro de suivi communiqué dans l’e-mail de confirmation.</p>
                                <p className="text-neutral-900 font-medium">Attention : La vérification des marchandises doit être effectuée au moment de leur prise de possession. Si le produit est endommagé, le client peut refuser la livraison et en informer le vendeur immédiatement.</p>
                            </div>
                        </section>
                    </Reveal>

                    {/* Rétractations et retours */}
                    <Reveal delay={0.7}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">07</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Rétractations & Retours</h2>
                            </div>
                            <div className="pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed space-y-6">
                                <p>Tout retour de produit doit faire l’objet d’un accord formel entre le vendeur et l'acquéreur.</p>
                                <p className="subpixel-antialiased italic underline decoration-primary/20 underline-offset-8">Les produits scellés ne peuvent être retournés s’ils ont été ouverts pour des raisons d'hygiène.</p>
                            </div>
                        </section>
                    </Reveal>

                    {/* Responsabilite */}
                    <Reveal delay={0.8}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">08</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Responsabilité</h2>
                            </div>
                            <p className="pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed italic">
                                La marketplace agit en qualité d'intermédiaire entre les clients et les vendeurs. En conséquence, elle ne saurait être tenue pour responsable des litiges relatifs à la qualité, la conformité ou la livraison des produits.
                            </p>
                        </section>
                    </Reveal>

                    {/* Données personnelles */}
                    <Reveal delay={0.9}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">09</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Données Personnelles</h2>
                            </div>
                            <p className="pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed leading-relaxed">
                                Les informations collectées lors de l’utilisation de la Marketplace sont traitées conformément à notre Politique de Confidentialité, disponible sur le site.
                            </p>
                        </section>
                    </Reveal>

                    {/* Modification des CGV */}
                    <Reveal delay={1.0}>
                        <section className="group">
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-primary/20 font-serif text-4xl italic group-hover:text-primary transition-colors duration-700">10</span>
                                <h2 className="font-serif text-3xl font-light text-neutral-900 group-hover:translate-x-4 transition-transform duration-700">Modification des CGV</h2>
                            </div>
                            <p className="pl-12 border-l border-neutral-100 text-neutral-500 font-light leading-relaxed">
                                La Marketplace se réserve le droit de modifier les présentes CGV à tout moment. Les nouvelles versions seront publiées sur la Marketplace et s’appliqueront aux commandes passées postérieurement.
                            </p>
                        </section>
                    </Reveal>
                </div>

                <div className="mt-40 pt-16 border-t border-neutral-100 text-center">
                    <p className="font-serif italic text-neutral-300 text-lg">Moomel Marketplace — L'excellence de la Beauté Africaine</p>
                </div>
            </div>
        </div>
    );
}
