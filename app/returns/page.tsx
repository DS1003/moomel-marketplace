'use client';

export default function ReturnsPage() {
    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <h1 className="text-4xl font-serif font-bold text-foreground mb-8">Politique de Retours</h1>
                <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <p>Votre satisfaction est notre priorité absolue.</p>

                    <h3>Conditions de retour</h3>
                    <p>Vous disposez d'un délai de 15 jours à compter de la réception de votre commande pour exercer votre droit de rétractation.</p>
                    <p>Les produits doivent être retournés :</p>
                    <ul>
                        <li>Dans leur emballage d'origine non ouvert</li>
                        <li>En parfait état de revente</li>
                        <li>Accompagnés de la facture d'achat</li>
                    </ul>

                    <h3>Remboursement</h3>
                    <p>Le remboursement sera effectué sur le moyen de paiement utilisé lors de l'achat, sous un délai de 7 jours après réception et vérification du colis retourné.</p>
                </div>
            </div>
        </div>
    );
}
