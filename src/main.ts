import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideHttpClient } from '@angular/common/http';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));


// bootstrapApplication(App, {
//   providers: [
//     provideHttpClient(),
//     importProvidersFrom(FormsModule)
//   ]
// });
