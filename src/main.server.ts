/***************************************************************************************************
 * Initialize the server environment - DO NOT EDIT
 **************************************************************************************************/
import { enableProdMode } from '@angular/core';
import { environment } from '../src/environments/environment';

if (environment.production) {
  enableProdMode();
}

// C'est cette ligne qui permet au fichier server.ts de fonctionner
export { AppServerModule } from './app/app.server.module';

// Si vous utilisez le moteur de rendu Universal standard
export { renderModule } from '@angular/platform-server';