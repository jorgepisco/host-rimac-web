// shell-rimac/src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { loadRemoteModule } from '@angular-architects/module-federation';

export const routes: Routes = [
  { 
    path: '', 
    component: HomeComponent, 
    pathMatch: 'full' 
  },
  {
    path: 'registro',
    loadChildren: () =>
      loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './CrearCuentaRoutes'
      })
      .then((m) => {
        console.log('Módulo cargado:', m);
        return m.CREAR_CUENTA_ROUTES;
      })
      .catch((err) => {
        console.error('Error al cargar el módulo:', err);
        throw err;
      })
  }
];