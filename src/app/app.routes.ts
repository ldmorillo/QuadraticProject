import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'presentacion',
    pathMatch: 'full',
  },
  {
    path: 'folder/:id',
    loadComponent: () =>
      import('./folder/folder.page').then((m) => m.FolderPage),
  },
  {
    path: 'presentacion',
    loadComponent: () => import('./presentacion/presentacion.page').then( m => m.PresentacionPage)
  },
  {
    path: 'multiplicacion',
    loadComponent: () => import('./multiplicacion/multiplicacion.page').then( m => m.MultiplicacionPage)
  },
  {
    path: 'cuadratica',
    loadComponent: () => import('./cuadratica/cuadratica.page').then( m => m.CuadraticaPage)
  },
];
