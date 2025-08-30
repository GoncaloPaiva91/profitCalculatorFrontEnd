import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { importProvidersFrom, LOCALE_ID } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';


// Import and register locale data
import { CommonModule, registerLocaleData } from '@angular/common';
import localePtPT from '@angular/common/locales/pt-PT'; // CURRENCY PIPE € para mostrar na tabela
registerLocaleData(localePtPT);

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(HttpClientModule, CommonModule), // modulos importandos para toda a aplicação referentes aos pedidos http e diretivas usados no HTML
    provideNoopAnimations(), provideAnimationsAsync(),
    { provide: LOCALE_ID, useValue: 'pt-PT' } // CURRENCY PIPE € para mostrar na tabela
  ]
}).catch(err => console.error(err));
