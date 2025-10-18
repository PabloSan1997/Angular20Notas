import { Routes } from '@angular/router';
import { Home } from './page/home/home';
import { Oneimage } from './page/oneimage/oneimage';
import { Ejemplo } from './myroute/ejemplo/ejemplo';
import { ejemplosRouters } from './myroute/ejemplo/ejemplo.routes';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'oneimage/:id', component: Oneimage },
  { path: 'ejemplo', component: Ejemplo, children: ejemplosRouters },
  { path: '**', redirectTo: '/home' },
];
