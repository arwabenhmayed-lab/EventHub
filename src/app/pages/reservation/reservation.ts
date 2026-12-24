import { Component, computed, inject, input } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';

function placesDisponiblesValidator(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const nombre = Number(control.value);

    if (!nombre || nombre < 1) {
      return null;
    }

    return nombre <= restantes
      ? null
      : { placesInsuffisantes: true };
  };
}

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation {
  id = input.required<string>();

  private fb = inject(FormBuilder);
  private evenementsService = inject(Evenements);
  private reservationsService = inject(Reservations);
  private session = inject(Session);
  private router = inject(Router);

  readonly evenement = computed(() =>
    this.evenementsService.obtenirParId(Number(this.id()))
  );

  readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });

  readonly utilisateur = this.session.utilisateur;

  formulaire = this.fb.group({
    nom: [
      this.session.utilisateur()?.nom ?? '',
      [
        Validators.required,
        Validators.pattern(/^\s*\S+(?:\s+\S+)+\s*$/)
      ]
    ],
    telephone: [
      '',
      [Validators.required, Validators.pattern(/^\d{8}$/)]
    ],
    nbPlaces: [
      1,
      [
        Validators.required,
        Validators.min(1),
        Validators.max(4),
        placesDisponiblesValidator(this.restantes())
      ]
    ],
    conditions: [false, Validators.requiredTrue]
  });

  reserver(): void {
    this.formulaire.markAllAsTouched();

    const evenement = this.evenement();
    const utilisateur = this.utilisateur();

    if (
      this.formulaire.invalid || !evenement || !utilisateur || this.restantes() < 1 || evenement.date < new Date()) {
      return;
      }

    const valeurs = this.formulaire.getRawValue();
  
    const nombrePlaces = Number(
      this.formulaire.getRawValue().nbPlaces
    );

    if (nombrePlaces > this.restantes()) {
      return;
    }

    this.reservationsService.ajouter({
      evenementId: evenement.id,
      email: utilisateur.email,
      nbPlaces: Number(valeurs.nbPlaces),
      telephone: valeurs.telephone!
    });

    alert('Votre réservation a été confirmée !');

    this.router.navigate(['/mes-reservations']);
  }

  get f() {
    return this.formulaire.controls;
  }
}
