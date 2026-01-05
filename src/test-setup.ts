import { ComponentFixtureAutoDetect } from '@angular/core/testing';
import { appConfig } from './app/app.config';

export default [
  ...appConfig.providers,
  { provide: ComponentFixtureAutoDetect, useValue: true },
];
