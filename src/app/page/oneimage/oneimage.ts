import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-oneimage',
  imports: [RouterLink],
  templateUrl: './oneimage.html',
  styleUrl: './oneimage.scss',
})
export class Oneimage {
  activeRouter = inject(ActivatedRoute);
  http = inject(HttpClient);
  mensaje = '';
  router = inject(Router);
  oneproduc: IProducto = {
    id: 0,
    title: '',
    image: '',
    description:''
  };

  ngOnInit() {
    const { id, name } = this.getData();
    if (!id || !name || isNaN(Number(id))) this.router.navigate(['/home']);
    else {
      this.mensaje = name;
      this.getProduct(Number(id));
    }
  }

  getData(): { id: string | null; name: string | null } {
    const name = this.activeRouter.snapshot.queryParamMap.get('mensaje');
    const id = this.activeRouter.snapshot.paramMap.get('id');
    return { id, name };
  }
  getProduct(id: number) {
    this.http.get<IProducto>(`https://fakestoreapi.com/products/${id}`).subscribe({
      next: (prod) => {
        this.oneproduc = prod;
      },
      error: () => {
        this.router.navigate(['/home']);
      },
    });
  }
}
