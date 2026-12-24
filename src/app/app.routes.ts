
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { organisateurGuard } from './guards/organisateur-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'evenements',
    pathMatch: 'full'
  },
  {
    path: 'evenements',
    loadComponent: () =>
      import('./pages/liste-evenements/liste-evenements')
        .then(m => m.ListeEvenements)
  },
  {
    path: 'evenements/:id',
    loadComponent: () =>
      import('./pages/detail-evenement/detail-evenement')
        .then(m => m.DetailEvenement)
  },
  {
    path: 'evenements/:id/reserver',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/reservation/reservation')
        .then(m => m.Reservation)
  },
  {
    path: 'mes-reservations',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/mes-reservations/mes-reservations')
        .then(m => m.MesReservations)
  },
  {
    path: 'organisateur/nouveau',
    canActivate: [organisateurGuard],
    loadComponent: () =>
      import('./pages/nouvel-evenement/nouvel-evenement')
        .then(m => m.NouvelEvenement)
  },
  {
    path: 'connexion',
    loadComponent: () =>
      import('./pages/connexion/connexion')
        .then(m => m.Connexion)
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/page-404/page-404')
        .then(m => m.Page404)
  }
];
