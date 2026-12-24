import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places-pipe';

@Component({
  selector: 'app-carte-evenement',
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {
  readonly maintenant = new Date();
  evenement = input.required<Evenement>();
  favori = output<number>();

  ajouterFavori(): void {
    this.favori.emit(this.evenement().id);
  }
}
