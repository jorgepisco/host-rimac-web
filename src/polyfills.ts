// src/polyfills.ts (en la app shell Rimac)

// Polyfills necesarios para AWS Cognito y microfrontends
(window as any).global = window;
(window as any).process = {
  env: { DEBUG: undefined },
  version: '',
  nextTick: function (fn: any, ...args: any[]) {
    setTimeout(() => fn(...args));
  }
};

// Buffer polyfill
import { Buffer } from 'buffer';
(window as any).Buffer = Buffer;