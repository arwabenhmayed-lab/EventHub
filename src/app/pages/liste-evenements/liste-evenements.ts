import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements-pipe';
import { TriEvenementsPipe, CritereTri } from '../../pipes/tri-evenements-pipe';
import { Categorie } from '../../modeles/evenement';

@Component({
  selector: 'app-liste-evenements',
  imports: [
    FormsModule,  
    CarteEvenement,
    FiltreEvenementsPipe,
    TriEvenementsPipe
  ],
  templateUrl: './liste-evenements.html',
  styleUrl: './liste-evenements.css'
})
export class ListeEvenements {
  private service = inject(Evenements);

  readonly evenements = this.service.evenements;

  recherche = signal('');
  categorie = signal<Categorie | ''>('');
  tri = signal<CritereTri>('dateAsc');

  favoris = signal<number[]>([]);

  changerFavori(id: number): void {
    this.favoris.update(liste =>
      liste.includes(id)
        ? liste.filter(f => f !== id)
        : [...liste, id]
    );
  }

  get nombreFavoris(): number {
    return this.favoris().length;
  }
}