import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="stat-card-wrap"
         [ngClass]="colorClass"
         [class.is-clickable]="clickable"
         (click)="onClick()">
      <div class="stat-card-body">
        <div>
          <p class="stat-label">{{ title }}</p>
          <h2 class="stat-value">{{ value }}</h2>
        </div>
        <div class="stat-icon-wrap">
          <i [class]="icon"></i>
        </div>
      </div>
      <div class="stat-bar"></div>
    </div>
  `,
  styleUrls: ['./stat-card.css']
})
export class StatCardComponent {
  @Input() title      = '';
  @Input() value: number | string = 0;
  @Input() icon       = 'fa-solid fa-chart-bar';
  @Input() colorClass = 'stat-blue';
  @Input() clickable  = false;

  @Output() cardClicked = new EventEmitter<string>();

  onClick(): void {
    if (this.clickable) this.cardClicked.emit(this.title);
  }
}