
import { Evenement } from '../modeles/evenement';

export const EVENEMENTS_INITIAUX: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier Angular 22',
    description: 'Apprendre à développer des applications web avec Angular.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date('2027-01-15T14:00:00'),
    lieu: 'Salle B12',
    capacite: 30,
    placesReservees: 12,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Conférence Intelligence Artificielle',
    description: 'Découverte de l’intelligence artificielle et de ses applications.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: new Date('2027-01-20T10:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 100,
    placesReservees: 100,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Compétition de programmation',
    description: 'Un challenge de programmation entre étudiants.',
    categorie: 'competition',
    club: 'Club Informatique',
    date: new Date('2027-02-05T09:00:00'),
    lieu: 'Laboratoire informatique',
    capacite: 25,
    placesReservees: 24,
    gratuit: false
  },
  {
    id: 4,
    titre: 'Sortie à Sidi Bou Said',
    description: 'Une journée de découverte et de détente.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date('2027-02-10T08:00:00'),
    lieu: 'Sidi Bou Said',
    capacite: 40,
    placesReservees: 15,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Atelier Python',
    description: 'Initiation à la programmation Python.',
    categorie: 'atelier',
    club: 'Club Robotique',
    date: new Date('2027-02-15T13:00:00'),
    lieu: 'Salle A5',
    capacite: 20,
    placesReservees: 5,
    gratuit: true
  },
  {
    id: 6,
    titre: 'Conférence Entrepreneuriat',
    description: 'Comment transformer une idée en projet.',
    categorie: 'conference',
    club: 'Club Entrepreneuriat',
    date: new Date('2027-03-01T11:00:00'),
    lieu: 'Amphithéâtre',
    capacite: 80,
    placesReservees: 20,
    gratuit: true
  },
  {
    id: 7,
    titre: 'Tournoi sportif',
    description: 'Compétition sportive entre étudiants.',
    categorie: 'competition',
    club: 'Club Sport',
    date: new Date('2026-12-10T09:00:00'),
    lieu: 'Terrain sportif',
    capacite: 50,
    placesReservees: 35,
    gratuit: true
  },
  {
    id: 8,
    titre: 'Sortie découverte',
    description: 'Une sortie culturelle pour les étudiants.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date('2027-03-15T08:00:00'),
    lieu: 'Carthage',
    capacite: 35,
    placesReservees: 10,
    gratuit: false
  }
];
