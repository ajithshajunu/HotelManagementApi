import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HotelHeader } from './components/hotel-header/hotel-header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,HotelHeader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('HotelManagementFe');
}
