import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

@Component({
  selector: 'app-detail-evenement',
  imports: [DatePipe, RouterLink],
  templateUrl: './detail-evenement.html',
  styleUrl: './detail-evenement.css'
})
export class DetailEvenement {
  private reservationsService = inject(Reservations);
private session = inject(Session);

readonly dejaInscrit = computed(() => {
  const evenement = this.evenement();
  const utilisateur = this.session.utilisateur();

  if (!evenement || !utilisateur) {
    return false;
  }

  return this.reservationsService.reservations().some(
    r => r.evenementId === evenement.id &&
         r.email === utilisateur.email
  );
});
  id = input.required<string>();

  private service = inject(Evenements);

  readonly evenement = computed(() =>
    this.service.obtenirParId(Number(this.id()))
  );

  getEvenementRestantes(): number {
    const evenement = this.evenement();

    return evenement
      ? evenement.capacite - evenement.placesReservees
      : 0;
  }

  get termine(): boolean {
    const evenement = this.evenement();
    return evenement ? evenement.date < new Date() : false;
  }
}
