import { Injectable, signal, computed } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';

@Injectable({
  providedIn: 'root'
})
export class Evenements {

  private _evenements = signal<Evenement[]>(EVENEMENTS_INITIAUX);

  readonly evenements = this._evenements.asReadonly();

  readonly nombreEvenements = computed(() => this._evenements().length);

  obtenirParId(id: number): Evenement | undefined {
    return this._evenements().find(e => e.id === id);
  }

ajouter(evenement: Omit<Evenement, 'id' | 'placesReservees'>): number {

  let id = 0;

  for (const evenementExistant of this._evenements()) {
    if (evenementExistant.id > id) {
      id = evenementExistant.id;
    }
  }

  id = id + 1;

  this._evenements.update(liste => [
    ...liste,
    { ...evenement, id, placesReservees: 0 }
  ]);

  return id;
}


  modifierPlacesReservees(id: number, variation: number): void {
    this._evenements.update(liste =>
      liste.map(e =>
        e.id === id
          ? { ...e, placesReservees: e.placesReservees + variation }
          : e
      )
    );
  }

  placesRestantes(evenement: Evenement): number {
    return evenement.capacite - evenement.placesReservees;
  }
}
