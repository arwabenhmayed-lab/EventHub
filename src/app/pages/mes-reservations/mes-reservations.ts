import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {
  private reservationsService = inject(Reservations);
  private session = inject(Session);
  private evenementsService = inject(Evenements);

  readonly mesReservations = computed(() => {
    const email = this.session.utilisateur()?.email;

    return email
      ? this.reservationsService.obtenirParEmail(email)
      : [];
  });

  obtenirEvenement(id: number) {
    return this.evenementsService.obtenirParId(id);
  }

  annuler(id: number): void {
    if (confirm('Voulez-vous vraiment annuler cette réservation ?')) {
      this.reservationsService.annuler(id);
    }
  }
}
