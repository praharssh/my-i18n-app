import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { App } from './app/app';
import { appConfig } from './app/app.config';

// Merge server-specific providers with appConfig
const serverConfig = {
  ...appConfig,
  providers: [
    ...(appConfig.providers || []),
    provideServerRendering() // Adds server-side rendering support
  ]
};

// Bootstrap the application with context
export default async function bootstrap() {
  return bootstrapApplication(App, serverConfig);
}