export type Categorie = 'atelier' | 'conference' | 'competition' | 'sortie';
export interface Evenement {
id: number;
titre: string;
description: string;
categorie: Categorie;
club: string; // ex. 'Club Robotique'
date: Date; // date et heure de début
lieu: string;
capacite: number; // nombre total de places
placesReservees: number;
gratuit: boolean;
}
export interface Reservation {
id: number;
evenementId: number;
email: string; // utilisateur connecté
nbPlaces: number; // 1 à 4
telephone: string;
dateReservation: Date;
}
export interface Utilisateur {
email: string;
nom: string;
role: 'etudiant' | 'organisateur';
}