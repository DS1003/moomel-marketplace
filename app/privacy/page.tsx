'use client';

export default function PrivacyPage() {
    return (
        <div className="bg-background min-h-screen py-16">
            <div className="container mx-auto px-4 max-w-3xl">
                <h1 className="text-4xl font-serif font-bold text-foreground mb-8">Politique de Confidentialité</h1>
                <div className="prose prose-neutral dark:prose-invert max-w-none">

                    <h3>Collecte des données</h3>
                    <p>Nous collectons les informations que vous nous fournissez lors de la création de votre compte, de vos commandes ou lors de vos échanges avec notre service client.</p>

                    <h3>Utilisation des données</h3>
                    <p>Vos données sont utilisées pour :</p>
                    <ul>
                        <li>Gérer vos commandes et livraisons</li>
                        <li>Améliorer votre expérience sur le site</li>
                        <li>Vous envoyer des offres personnalisées (avec votre accord)</li>
                    </ul>

                    <h3>Protection</h3>
                    <p>Nous mettons en œuvre toutes les mesures de sécurité nécessaires pour protéger vos données personnelles.</p>
                </div>
            </div>
        </div>
    );
}
