# Créneau

Surf, voile, kite, planeur, parapente : une seule application pour trouver son créneau météo.
Un moteur de prévision commun, une lecture par sport, et la géographie de chaque spot. Prototype, version 0.3.0.

**Ouvrir l’application : https://mzr403.github.io/creneau-app/**

Sur iPhone, dans Safari : bouton Partager, puis « Sur l’écran d’accueil » pour l’installer.

## À savoir

- Créneau est une aide à la décision. Elle ne donne jamais de feu vert et ne remplace ni les bulletins officiels, ni la formation, ni le jugement sur place.
- Vos spots, carnets et réglages restent sur votre appareil. Les coordonnées des spots sont envoyées à Open-Meteo pour obtenir la prévision ; pour le relief, l’app télécharge chez AWS les tuiles d’altitude qui entourent chaque spot. La recherche de lieux envoie la position du repère au serveur Overpass d’OpenStreetMap.
- Prévisions : [Open-Meteo](https://open-meteo.com), licence CC BY 4.0, accès gratuit réservé à un usage non commercial.
- Cartes : © les contributeurs d’OpenStreetMap, balisage OpenSeaMap.
- Relief : [Terrain Tiles](https://registry.opendata.aws/terrain-tiles) (Mapzen, hébergé par AWS) ; mentions des fournisseurs dans [LICENCES-TIERS.md](LICENCES-TIERS.md).

## Contenu de ce dépôt

Uniquement la version compilée de l’application, servie telle quelle par GitHub Pages. Les licences des bibliothèques incluses sont dans [LICENCES-TIERS.md](LICENCES-TIERS.md). Le code de l’application reste la propriété de son auteur.
