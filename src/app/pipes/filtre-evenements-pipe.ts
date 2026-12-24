import { Pipe, PipeTransform } from '@angular/core';
import { Evenement, Categorie } from '../modeles/evenement';

@Pipe({
  name: 'filtreEvenements'
})
export class FiltreEvenementsPipe implements PipeTransform {

  transform(
    evenements: Evenement[],
    recherche: string = '',
    categorie: Categorie | '' = '' )
    : Evenement[] {
      return evenements.filter(evenement => {
      const texte = recherche.toLowerCase().trim();

      const correspondRecherche = evenement.titre.toLowerCase().includes(texte) || evenement.club.toLowerCase().includes(texte);
      
      const correspondCategorie = categorie === '' || evenement.categorie === categorie;

      return correspondRecherche && correspondCategorie;
    });
  }}