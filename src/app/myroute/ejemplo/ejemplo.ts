import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-ejemplo',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './ejemplo.html',
  styleUrl: './ejemplo.scss'
})
export class Ejemplo {

}
