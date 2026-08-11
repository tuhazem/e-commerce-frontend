import { Component, inject } from '@angular/core';
import { NgClass, NgForOf } from '@angular/common';

import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [NgForOf, NgClass],
  template: `
    <div class="toast-container position-fixed bottom-0 end-0 p-3" style="z-index: 1080;">
      <div *ngFor="let toast of toasts()" class="toast show align-items-center border-0 mb-2" [ngClass]="'text-bg-' + toast.type">
        <div class="d-flex">
          <div class="toast-body">
            <strong class="d-block">{{ toast.title }}</strong>
            <span>{{ toast.message }}</span>
          </div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" (click)="toastService.dismiss(toast.id)"></button>
        </div>
      </div>
    </div>
  `
})
export class ToastContainerComponent {
  readonly toastService = inject(ToastService);
  readonly toasts = this.toastService.toasts;
}
