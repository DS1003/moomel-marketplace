'use client';

export default function LegalPage() {
    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <h1 className="text-4xl font-serif font-bold text-foreground mb-8">Politique de Livraison</h1>
                <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <p>Chez Moomel, nous nous efforçons de rendre votre expérience d'achat aussi fluide que possible.</p>

                    <h3>Zones de Livraison</h3>
                    <p>Nous livrons sur l'ensemble du territoire sénégalais et à l'international via nos partenaires DHL.</p>

                    <h3>Tarifs</h3>
                    <ul>
                        <li><strong>Dakar (Zone 1) :</strong> 1.500 FCFA</li>
                        <li><strong>Banlieue (Zone 2) :</strong> 2.500 FCFA</li>
                        <li><strong>Régions :</strong> À partir de 3.500 FCFA</li>
                    </ul>

                    <h3>Délais</h3>
                    <p>Les commandes passées avant 12h sont généralement traitées le jour même.</p>
                </div>
            </div>
        </div>
    );
}
