// Simulation de la copie de GESTOCK (données fictives de la maquette).
// En production : table article + stock_magasin, mise à jour toutes les 5 minutes.
window.GESTOCK = {
 "synchro": "2026-12-02T14:35:00",
 "source": "Données fictives simulant la copie de GESTOCK (maquette)",
 "magasins": [
  {
   "id": "angers",
   "ville": "Angers",
   "note": "Siège social"
  },
  {
   "id": "nantes",
   "ville": "Nantes",
   "note": ""
  },
  {
   "id": "le-mans",
   "ville": "Le Mans",
   "note": ""
  },
  {
   "id": "cholet",
   "ville": "Cholet",
   "note": ""
  },
  {
   "id": "la-roche",
   "ville": "La Roche-sur-Yon",
   "note": ""
  },
  {
   "id": "saumur",
   "ville": "Saumur",
   "note": ""
  }
 ],
 "categories": [
  "Running",
  "Fitness",
  "Sports collectifs",
  "Location outdoor"
 ],
 "articles": [
  {
   "ref": "RUN-1001",
   "libelle": "Chaussures de running Aero 3",
   "categorie": "Running",
   "prix": 89.9,
   "location": false,
   "stock": {
    "angers": 1,
    "nantes": 1,
    "le-mans": 0,
    "cholet": 15,
    "la-roche": 20,
    "saumur": 1
   }
  },
  {
   "ref": "RUN-1002",
   "libelle": "Chaussures trail Ridge GTX",
   "categorie": "Running",
   "prix": 129.0,
   "location": false,
   "stock": {
    "angers": 6,
    "nantes": 3,
    "le-mans": 22,
    "cholet": 0,
    "la-roche": 3,
    "saumur": 5
   }
  },
  {
   "ref": "RUN-1003",
   "libelle": "Short running léger Pulse",
   "categorie": "Running",
   "prix": 24.9,
   "location": false,
   "stock": {
    "angers": 16,
    "nantes": 0,
    "le-mans": 3,
    "cholet": 13,
    "la-roche": 21,
    "saumur": 0
   }
  },
  {
   "ref": "RUN-1004",
   "libelle": "Montre GPS Stride 2",
   "categorie": "Running",
   "prix": 179.0,
   "location": false,
   "stock": {
    "angers": 3,
    "nantes": 3,
    "le-mans": 10,
    "cholet": 3,
    "la-roche": 22,
    "saumur": 0
   }
  },
  {
   "ref": "RUN-1005",
   "libelle": "Veste coupe-vent Breeze",
   "categorie": "Running",
   "prix": 59.9,
   "location": false,
   "stock": {
    "angers": 3,
    "nantes": 14,
    "le-mans": 18,
    "cholet": 1,
    "la-roche": 11,
    "saumur": 0
   }
  },
  {
   "ref": "RUN-1006",
   "libelle": "Ceinture d'hydratation Flow",
   "categorie": "Running",
   "prix": 19.9,
   "location": false,
   "stock": {
    "angers": 2,
    "nantes": 18,
    "le-mans": 1,
    "cholet": 0,
    "la-roche": 14,
    "saumur": 0
   }
  },
  {
   "ref": "FIT-2001",
   "libelle": "Tapis de sol Yoga Pro 8 mm",
   "categorie": "Fitness",
   "prix": 22.9,
   "location": false,
   "stock": {
    "angers": 5,
    "nantes": 6,
    "le-mans": 22,
    "cholet": 14,
    "la-roche": 2,
    "saumur": 22
   }
  },
  {
   "ref": "FIT-2002",
   "libelle": "Haltères réglables 2 x 10 kg",
   "categorie": "Fitness",
   "prix": 79.0,
   "location": false,
   "stock": {
    "angers": 6,
    "nantes": 12,
    "le-mans": 25,
    "cholet": 0,
    "la-roche": 13,
    "saumur": 25
   }
  },
  {
   "ref": "FIT-2003",
   "libelle": "Kettlebell fonte 12 kg",
   "categorie": "Fitness",
   "prix": 34.9,
   "location": false,
   "stock": {
    "angers": 13,
    "nantes": 25,
    "le-mans": 2,
    "cholet": 3,
    "la-roche": 0,
    "saumur": 0
   }
  },
  {
   "ref": "FIT-2004",
   "libelle": "Élastiques de résistance (lot de 5)",
   "categorie": "Fitness",
   "prix": 16.9,
   "location": false,
   "stock": {
    "angers": 8,
    "nantes": 16,
    "le-mans": 2,
    "cholet": 0,
    "la-roche": 21,
    "saumur": 1
   }
  },
  {
   "ref": "FIT-2005",
   "libelle": "Corde à sauter speed",
   "categorie": "Fitness",
   "prix": 12.5,
   "location": false,
   "stock": {
    "angers": 21,
    "nantes": 2,
    "le-mans": 25,
    "cholet": 11,
    "la-roche": 0,
    "saumur": 0
   }
  },
  {
   "ref": "FIT-2006",
   "libelle": "Banc de musculation pliable",
   "categorie": "Fitness",
   "prix": 149.0,
   "location": false,
   "stock": {
    "angers": 1,
    "nantes": 0,
    "le-mans": 9,
    "cholet": 1,
    "la-roche": 0,
    "saumur": 23
   }
  },
  {
   "ref": "COL-3001",
   "libelle": "Ballon de football Match T5",
   "categorie": "Sports collectifs",
   "prix": 19.9,
   "location": false,
   "stock": {
    "angers": 8,
    "nantes": 20,
    "le-mans": 24,
    "cholet": 5,
    "la-roche": 25,
    "saumur": 16
   }
  },
  {
   "ref": "COL-3002",
   "libelle": "Ballon de basket Court T7",
   "categorie": "Sports collectifs",
   "prix": 24.9,
   "location": false,
   "stock": {
    "angers": 2,
    "nantes": 0,
    "le-mans": 5,
    "cholet": 1,
    "la-roche": 7,
    "saumur": 1
   }
  },
  {
   "ref": "COL-3003",
   "libelle": "Maillot de rugby Équipe",
   "categorie": "Sports collectifs",
   "prix": 39.9,
   "location": false,
   "stock": {
    "angers": 0,
    "nantes": 21,
    "le-mans": 0,
    "cholet": 1,
    "la-roche": 0,
    "saumur": 2
   }
  },
  {
   "ref": "COL-3004",
   "libelle": "Protège-tibias Guard",
   "categorie": "Sports collectifs",
   "prix": 14.9,
   "location": false,
   "stock": {
    "angers": 0,
    "nantes": 2,
    "le-mans": 19,
    "cholet": 0,
    "la-roche": 18,
    "saumur": 13
   }
  },
  {
   "ref": "COL-3005",
   "libelle": "Filet de volley loisir",
   "categorie": "Sports collectifs",
   "prix": 44.9,
   "location": false,
   "stock": {
    "angers": 0,
    "nantes": 0,
    "le-mans": 2,
    "cholet": 9,
    "la-roche": 10,
    "saumur": 20
   }
  },
  {
   "ref": "COL-3006",
   "libelle": "Chaussures de handball Grip",
   "categorie": "Sports collectifs",
   "prix": 69.9,
   "location": false,
   "stock": {
    "angers": 3,
    "nantes": 4,
    "le-mans": 13,
    "cholet": 6,
    "la-roche": 12,
    "saumur": 9
   }
  },
  {
   "ref": "LOC-4001",
   "libelle": "Tente 3 places (location / jour)",
   "categorie": "Location outdoor",
   "prix": 18.0,
   "location": true,
   "stock": {
    "angers": 1,
    "nantes": 6,
    "le-mans": 1,
    "cholet": 6,
    "la-roche": 6,
    "saumur": 6
   }
  },
  {
   "ref": "LOC-4002",
   "libelle": "Sac à dos rando 50 L (location / jour)",
   "categorie": "Location outdoor",
   "prix": 9.0,
   "location": true,
   "stock": {
    "angers": 2,
    "nantes": 1,
    "le-mans": 6,
    "cholet": 6,
    "la-roche": 6,
    "saumur": 6
   }
  },
  {
   "ref": "LOC-4003",
   "libelle": "Paire de raquettes à neige (location / jour)",
   "categorie": "Location outdoor",
   "prix": 12.0,
   "location": true,
   "stock": {
    "angers": 6,
    "nantes": 0,
    "le-mans": 0,
    "cholet": 6,
    "la-roche": 3,
    "saumur": 6
   }
  },
  {
   "ref": "LOC-4004",
   "libelle": "Vélo VTT adulte (location / jour)",
   "categorie": "Location outdoor",
   "prix": 25.0,
   "location": true,
   "stock": {
    "angers": 6,
    "nantes": 6,
    "le-mans": 6,
    "cholet": 6,
    "la-roche": 6,
    "saumur": 6
   }
  },
  {
   "ref": "LOC-4005",
   "libelle": "Paddle gonflable (location / jour)",
   "categorie": "Location outdoor",
   "prix": 30.0,
   "location": true,
   "stock": {
    "angers": 6,
    "nantes": 3,
    "le-mans": 2,
    "cholet": 6,
    "la-roche": 6,
    "saumur": 4
   }
  },
  {
   "ref": "LOC-4006",
   "libelle": "Réchaud et popote (location / jour)",
   "categorie": "Location outdoor",
   "prix": 6.0,
   "location": true,
   "stock": {
    "angers": 0,
    "nantes": 6,
    "le-mans": 0,
    "cholet": 6,
    "la-roche": 6,
    "saumur": 0
   }
  }
 ]
};
