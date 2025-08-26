// src/app/crear-cuenta/crear-cuenta.routes.ts
import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { HomeComponent } from './home.component';
import { loadRemoteModule } from '@angular-architects/module-federation';

export const CREAR_CUENTA_ROUTES: Routes = [
  {
    path: '',
    component: HomeComponent,
    pathMatch: 'full'
  },
  {
    path: 'registro',
    loadChildren: () =>
      loadRemoteModule({
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        remoteName: 'mfeRegistro',
        exposedModule: './CrearCuentaModule',
      }).then((m) => m.CrearCuentaModule),
  },
];