import { Component, inject } from '@angular/core';
import { Productos } from '../../productos';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  produc = inject(Productos);
  router = inject(Router);
  ngOnInit() {
    this.produc.leerProductos();
  }

  goId(id: number) {
    this.router.navigate(['/oneimage', id], {
      queryParams: {
        mensaje: 'Esto es un producto',
      },
    });
  }

  goEjemplo() {
    this.router.navigate(['/ejemplo']);
  }
}
