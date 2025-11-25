import { Component } from '@angular/core';

@Component({
  selector: 'app-acceuil',
  imports: [],
  templateUrl: './acceuil.html',
  styleUrl: './acceuil.scss',
})
export class Acceuil {
  data=[
    { nom: 'Utilisateur 1' },
    { nom: 'Utilisateur 2' },
    { nom: 'Utilisateur 3' }
  ];
  displayedColumns = ['nom'];

  items = [
    'Élément 1',
    'Élément 2',
    'Élément 3',
    'Élément 4',
    'Élément 5',
    'Élément 6'
  ];
}
