// src/app/services/theme.service.ts
import { Injectable } from '@angular/core';

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  brandName: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private rimacTheme: ThemeConfig = {
    primaryColor: '#EF3340', // Rojo Rimac
    secondaryColor: '#B71C1C',
    brandName: 'Rimac Seguros'
  };

  getTheme(): ThemeConfig {
    return this.rimacTheme;
  }

  applyTheme(): void {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', this.rimacTheme.primaryColor);
    root.style.setProperty('--secondary-color', this.rimacTheme.secondaryColor);
  }
}