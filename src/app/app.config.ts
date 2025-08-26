import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';

// Importar las interfaces de configuración de Cognito
export interface CognitoConfig {
  region: string;
  userPoolId: string;
  userPoolWebClientId: string;
  identityPoolId?: string;
}

export const AWS_COGNITO_CONFIG: CognitoConfig = {
  region: 'us-east-2', // Tu región
  userPoolId: 'us-east-2_xu1eWqfGS', // Tu User Pool ID
  userPoolWebClientId: 'v4dqrhvu246ldic96k8vmtikc', // Tu App Client ID
};

// Token de inyección
import { InjectionToken } from '@angular/core';
export const COGNITO_CONFIG_TOKEN = new InjectionToken<CognitoConfig>('CognitoConfig');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // Proporcionar la configuración de Cognito globalmente
    {
      provide: COGNITO_CONFIG_TOKEN,
      useValue: AWS_COGNITO_CONFIG
    }
  ]
};