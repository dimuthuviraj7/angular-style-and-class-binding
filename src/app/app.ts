import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  color: string = 'blue';
  title: string = 'Angular 16 Signal Example';

  isActive: boolean = true;
  isActiveTwo: boolean = false;

  name: string = 'DVP';
}
