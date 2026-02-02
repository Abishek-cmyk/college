import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appConfig } from './app/app.config';
import { QuizComponent } from './app/quiz.component';


bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

  bootstrapApplication(QuizComponent)