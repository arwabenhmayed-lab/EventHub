import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({
  name: 'etatPlaces'
})
export class EtatPlacesPipe implements PipeTransform {

  transform(evenement: Evenement): string {

    const maintenant = new Date();

    if (evenement.date < maintenant) {
      return 'Terminé';
    }

    const placesLibres = evenement.capacite - evenement.placesReservees;

    if (placesLibres === 0) {
      return 'Complet';
    }

    else if (placesLibres === 1) {
      return 'Dernière place disponible';
    }
    else{
      return placesLibres + " places disponibles";
    }
  }
}
