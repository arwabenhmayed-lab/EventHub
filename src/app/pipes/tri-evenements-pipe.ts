import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'dateAsc' | 'dateDesc' | 'places';

@Pipe({
  name: 'triEvenements'
})
export class TriEvenementsPipe implements PipeTransform {

  transform(
    evenements: Evenement[],
    critere: CritereTri = 'dateAsc'
  ): 
  Evenement[] {
    return [...evenements].sort((a, b) => {
      if (critere === 'dateAsc') {
        return a.date.getTime() - b.date.getTime();
      }

      if (critere === 'dateDesc') {
        return b.date.getTime() - a.date.getTime();
      }

      const placesA = a.capacite - a.placesReservees;
      const placesB = b.capacite - b.placesReservees;

      return placesA - placesB;
      
    });
  }
}
