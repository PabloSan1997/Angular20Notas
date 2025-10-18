import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Productos {
  http = inject(HttpClient);
  productos: IProducto[] = [];

  leerProductos() {
    this.http.get<IProducto[]>('https://fakestoreapi.com/products').subscribe({
      next: (data) => {
        this.productos = data;
      },
      error: (error) => {
        console.log(error);
      },
    });
  }

  getProductos(){
    return this.productos;
  }
}
