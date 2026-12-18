import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Chargerstore } from '../../../ChargersStore';
import { PluralpipePipe } from '../../shared/pluralpipe-pipe';

@Component({
  imports: [RouterLink,PluralpipePipe],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {
  constructor(private store:Chargerstore){}
}
