import { Component, signal } from '@angular/core';
import { PlayerCard } from './player-card/player-card';

@Component({
  selector: 'app-root',
  imports: [PlayerCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dream-squad');
}
