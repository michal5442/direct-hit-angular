import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserGuess } from './components/user-guess/user-guess';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,UserGuess],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
}
