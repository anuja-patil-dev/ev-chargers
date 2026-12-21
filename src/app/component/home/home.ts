import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Chargerstore } from '../../../ChargersStore';


@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  constructor(private store:Chargerstore){}
}
