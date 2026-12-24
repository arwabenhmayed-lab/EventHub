import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Session } from '../../services/session';
import { Reservations } from '../../services/reservations';

@Component({
  selector: 'app-entete',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './entete.html',
  styleUrl: './entete.css'
})
export class Entete {
  readonly session = inject(Session);
  private reservationsService = inject(Reservations);

  readonly nombreReservations = computed(() => {
    const utilisateur = this.session.utilisateur();

    if (!utilisateur) {
      return 0;
    }

    return this.reservationsService.reservations().filter(
      r => r.email === utilisateur.email
    ).length;
  });

  deconnecter(): void {
    this.session.deconnecter();
  }
}
