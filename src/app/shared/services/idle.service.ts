// idle.service.ts
import { Injectable, EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class IdleService {
  private timeoutId: any;
  public timeout: number = 300000; // 5 minutes (in milliseconds)
  public onTimeout: EventEmitter<void> = new EventEmitter<void>();

  constructor() {}

  resetTimer(): void {
    clearTimeout(this.timeoutId);
    this.startTimer();
  }

  private startTimer(): void {
    this.timeoutId = setTimeout(() => {
      // this.onTimeout.emit();
    }, this.timeout);
  }

  // Save last activity timestamp to localStorage
  private updateLastActivity(): void {
    localStorage.setItem('lastActivity', Date.now().toString());
  }

  // Get last activity timestamp from localStorage
  getLastActivity(): number {
    return parseInt(localStorage.getItem('lastActivity') || '0', 10);
  }

  // Reset timer and update last activity timestamp
  userDidActivity(): void {
    this.resetTimer();
    this.updateLastActivity();
  }
}