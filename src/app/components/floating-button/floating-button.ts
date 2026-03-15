import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-floating-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './floating-button.html',
  styleUrl: './floating-button.css',
})
export class FloatingButton {
  @Input() bookAppointment: (serviceName?: string) => void = () => {};
}
