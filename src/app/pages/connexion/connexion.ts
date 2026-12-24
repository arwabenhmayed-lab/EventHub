import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  private fb = inject(FormBuilder);
  private session = inject(Session);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  erreur = '';

  formulaire = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });

  connecter(): void {
    this.formulaire.markAllAsTouched();

    if (this.formulaire.invalid) {
      return;
    }

    const { email, motDePasse } = this.formulaire.getRawValue();

    const resultat = this.session.connecter(email!, motDePasse!);

    if (resultat) {
      const retour = this.route.snapshot.queryParamMap.get('retour');

      this.router.navigateByUrl(retour || '/evenements');
    } else {
      this.erreur = 'Email ou mot de passe incorrect.';
    }
  }

  get f() {
    return this.formulaire.controls;
  }
}
