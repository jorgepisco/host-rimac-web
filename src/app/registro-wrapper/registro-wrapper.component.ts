// src/app/registro-wrapper/registro-wrapper.component.ts
import { Component, OnInit, ViewChild, ViewContainerRef, Injector } from '@angular/core';
import { loadRemoteModule } from '@angular-architects/module-federation';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-registro-wrapper',
  template: '<div #container></div>'
})
export class RegistroWrapperComponent implements OnInit {
  @ViewChild('container', { read: ViewContainerRef, static: true })
  container!: ViewContainerRef;

  constructor(
    private injector: Injector,
    private themeService: ThemeService
  ) {}

  async ngOnInit() {
    try {
      const { RegistroModule } = await loadRemoteModule({
        type: 'module',
        remoteEntry: 'http://localhost:4201/remoteEntry.js',
        exposedModule: './RegistroModule'
      });

      // Crear un injector personalizado con el tema
      const injector = Injector.create({
        providers: [
          {
            provide: 'THEME_CONFIG',
            useValue: this.themeService.getTheme()
          }
        ],
        parent: this.injector
      });

      // Aquí cargarías el componente del módulo remoto
      // con el injector personalizado
    } catch (error) {
      console.error('Error loading remote module:', error);
    }
  }
}