import { Component } from '@angular/core';

@Component({
  selector: 'app-estructuras',
  templateUrl: './estructuras.component.html',
  styleUrls: ['./estructuras.component.scss']
})
export class EstructurasComponent {
  mostrar = true; // para *ngIf
  frutas = ['Manzana', 'Banana', 'Fresa', 'Piña']; // para *ngFor
  opcion = 'A'; // para ngSwitch
}
