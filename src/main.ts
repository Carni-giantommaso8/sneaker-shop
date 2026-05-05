import { bootstrapApplication } from '@angular/platform-browser'; // bootstrap app Angular
import { appConfig } from './app/app.config'; // import configurazione dell'app
import { AppComponent } from './app/app.component'; // import root component

bootstrapApplication(AppComponent, appConfig) // avvia l'applicazione
  .catch((err) => console.error(err)); // gestisce errori di bootstrap
