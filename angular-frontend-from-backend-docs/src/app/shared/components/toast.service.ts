import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  type: 'success' | 'danger' | 'info';
  title: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly toastsSignal = signal<ToastMessage[]>([]);
  readonly toasts = this.toastsSignal.asReadonly();

  success(title: string, message: string): void {
    this.pushToast({ type: 'success', title, message });
  }

  error(title: string, message: string): void {
    this.pushToast({ type: 'danger', title, message });
  }

  info(title: string, message: string): void {
    this.pushToast({ type: 'info', title, message });
  }

  dismiss(id: number): void {
    this.toastsSignal.set(this.toastsSignal().filter((toast) => toast.id !== id));
  }

  private pushToast(payload: Omit<ToastMessage, 'id'>): void {
    this.toastsSignal.set([...this.toastsSignal(), { ...payload, id: Date.now() }]);
  }
}
