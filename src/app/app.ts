import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Entete } from './composants/entete/entete';
import { PiedPage } from './composants/pied-page/pied-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Entete, PiedPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
