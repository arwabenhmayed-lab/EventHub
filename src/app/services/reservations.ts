import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Evenements } from './evenements';

@Injectable({
  providedIn: 'root'
})
export class Reservations {
  private _reservations = signal<Reservation[]>([]);

  readonly reservations = this._reservations.asReadonly();

  constructor(private evenementsService: Evenements) {}

  ajouter(reservation: Omit<Reservation, 'id' | 'dateReservation'>): number {
    const id = Math.max(0,...this._reservations().map(r => r.id)) + 1;

    const nouvelleReservation: Reservation = {...reservation,id,dateReservation: new Date()};

    this._reservations.update(liste => [
      ...liste,
      nouvelleReservation
    ]);

    this.evenementsService.modifierPlacesReservees(reservation.evenementId,reservation.nbPlaces);

    return id;

  }

  obtenirParEmail(email: string): Reservation[] {
    return this._reservations().filter(
        r => r.email === email
    );
  }

  annuler(id: number): void {
    const reservation = this._reservations().find(r => r.id === id);
    if (!reservation) {
      return;
    }

    this._reservations.update(liste =>
      liste.filter(r => r.id !== id)
    );

    this.evenementsService.modifierPlacesReservees(
        reservation.evenementId,-reservation.nbPlaces
    );
  }

}
