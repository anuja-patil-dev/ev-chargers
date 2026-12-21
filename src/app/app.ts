import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Chargerstore } from '../ChargersStore';
import { PluralpipePipe } from './shared/pluralpipe-pipe';

@Component({
  imports: [RouterOutlet,PluralpipePipe],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
constructor(private store:Chargerstore){}
}
