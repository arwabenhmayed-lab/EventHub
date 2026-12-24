import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie } from '../../modeles/evenement';

const dateFutureValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  if (!control.value) {
    return null;
  }

  const date = new Date(control.value);

  return date.getTime() > Date.now()
    ? null
    : { dateNonValide: true };
};

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})
export class NouvelEvenement {
  private fb = inject(FormBuilder);
  private service = inject(Evenements);
  private router = inject(Router);

  formulaire = this.fb.group({
    titre: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(60)
    ]],
    description: ['', [
      Validators.required,
      Validators.minLength(20)
    ]],
    categorie: ['atelier' as Categorie, Validators.required],
    club: ['', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFutureValidator]],
    capacite: [5, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^[0-9]+$/)
    ]],
    gratuit: [true]
  });

  publier(): void {
    this.formulaire.markAllAsTouched();

    if (this.formulaire.invalid) {
      return;
    }

    const valeurs = this.formulaire.getRawValue();

    const id = this.service.ajouter({
      titre: valeurs.titre!,
      description: valeurs.description!,
      categorie: valeurs.categorie!,
      club: valeurs.club!,
      lieu: valeurs.lieu!,
      date: new Date(valeurs.date!),
      capacite: Number(valeurs.capacite),
      gratuit: valeurs.gratuit!
    });

    alert('Événement publié avec succès !');

    this.router.navigate(['/evenements', id]);
  }

  get f() {
    return this.formulaire.controls;
  }
}
