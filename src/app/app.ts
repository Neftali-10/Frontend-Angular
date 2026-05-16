import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nvbar } from "./components/nvbar/nvbar";
import { Fooder } from "./components/fooder/fooder";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Nvbar, Fooder],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practicaFronted');
}
