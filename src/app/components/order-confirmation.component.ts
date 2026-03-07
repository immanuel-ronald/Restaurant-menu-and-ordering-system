import { Component, OnInit, signal,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  template: `
  <div class="confirmation-page">

    <div class="confetti-bg">
      @for (c of confetti; track c) {
        <div class="confetti-piece" [style]="c"></div>
      }
    </div>

    <div class="confirmation-card">

      <!-- Animated checkmark -->
      <div class="check-circle" [class.animate]="animateDone()">
        <mat-icon>check</mat-icon>
      </div>

      <h1>Order Placed! 🎉</h1>
      <p class="sub">Your delicious food is being prepared with love.</p>

      <!-- Order ID -->
      <div class="order-id-box">
        <span class="label">Order ID</span>
        <span class="value">#{{ orderId }}</span>
      </div>

      <!-- Delivery timeline -->
      <div class="timeline">

        <div class="step done">
          <div class="step-icon"><mat-icon>check_circle</mat-icon></div>
          <div class="step-text">
            <strong>Order Confirmed</strong>
            <span>Just now</span>
          </div>
        </div>

        <div class="step-line active"></div>

        <div class="step active-step">
          <div class="step-icon pulse"><mat-icon>restaurant</mat-icon></div>
          <div class="step-text">
            <strong>Preparing</strong>
            <span>~10 mins</span>
          </div>
        </div>

        <div class="step-line"></div>

        <div class="step">
          <div class="step-icon grey"><mat-icon>delivery_dining</mat-icon></div>
          <div class="step-text">
            <strong>Out for Delivery</strong>
            <span>~25 mins</span>
          </div>
        </div>

        <div class="step-line"></div>

        <div class="step">
          <div class="step-icon grey"><mat-icon>home</mat-icon></div>
          <div class="step-text">
            <strong>Delivered</strong>
            <span>~40 mins</span>
          </div>
        </div>

      </div>

      <div class="eta-badge">
        <mat-icon>schedule</mat-icon>
        Estimated Delivery: <strong>35–45 mins</strong>
      </div>

      <div class="action-buttons">
        <button mat-raised-button class="back-btn" (click)="goToMenu()">
          <mat-icon>restaurant_menu</mat-icon>
          Order More Food
        </button>
      </div>

    </div>
  </div>
  `,
  styles: [`
  .confirmation-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #f8f9fa 0%, #eff6ff 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    position: relative;
    overflow: hidden;
    font-family: 'Roboto', sans-serif;
  }

  .confetti-bg {
    position: absolute;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
  }

  .confetti-piece {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    animation: fall linear infinite;
  }

  @keyframes fall {
    0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
    100% { transform: translateY(110vh) rotate(720deg); opacity: 0; }
  }

  .confirmation-card {
    background: white;
    border-radius: 24px;
    padding: 48px 40px;
    max-width: 520px;
    width: 100%;
    text-align: center;
    box-shadow: 0 20px 60px rgba(37, 99, 235, 0.15);
    position: relative;
    z-index: 1;
  }

  /* Check circle */
  .check-circle {
    width: 90px;
    height: 90px;
    background: #e8f5e9;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 24px;
    transform: scale(0);
    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .check-circle.animate {
    transform: scale(1);
  }

  .check-circle mat-icon {
    font-size: 48px !important;
    width: 48px !important;
    height: 48px !important;
    color: #48c479;
  }

  h1 {
    font-size: 2em;
    font-weight: 700;
    color: #282c3f;
    margin: 0 0 8px;
  }

  .sub {
    color: #93959f;
    margin: 0 0 28px;
    font-size: 1em;
  }

  /* Order ID */
  .order-id-box {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #f7f7f7;
    border-radius: 12px;
    padding: 12px 24px;
    margin-bottom: 32px;
  }

  .label {
    font-size: 0.85em;
    color: #93959f;
  }

  .value {
    font-weight: 700;
    font-size: 1.1em;
    color: #2563eb;
    letter-spacing: 1px;
  }

  /* Timeline */
  .timeline {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    margin-bottom: 28px;
    flex-wrap: nowrap;
    overflow-x: auto;
  }

  .step {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    min-width: 80px;
  }

  .step-icon {
    width: 44px;
    height: 44px;
    background: #e9e9eb;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .step-icon mat-icon {
    font-size: 22px !important;
    width: 22px !important;
    height: 22px !important;
    color: white;
  }

  .step.done .step-icon {
    background: #48c479;
  }

  .step.active-step .step-icon {
    background: #2563eb;
  }

  .step-icon.grey mat-icon { color: #ccc; }

  .step-icon.pulse {
    animation: pulse 1.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(37,99,235,0.4); }
    50% { box-shadow: 0 0 0 10px rgba(37,99,235,0); }
  }

  .step-text strong {
    display: block;
    font-size: 0.75em;
    color: #282c3f;
  }

  .step-text span {
    font-size: 0.7em;
    color: #93959f;
  }

  .step-line {
    flex: 1;
    height: 3px;
    background: #e9e9eb;
    min-width: 24px;
    margin-bottom: 20px;
  }

  .step-line.active {
    background: linear-gradient(to right, #48c479, #2563eb);
  }

  /* ETA */
  .eta-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #eff6ff;
    color: #2563eb;
    border-radius: 100px;
    padding: 10px 20px;
    font-size: 0.9em;
    margin-bottom: 32px;
  }

  .eta-badge mat-icon {
    font-size: 18px !important;
    width: 18px !important;
    height: 18px !important;
  }

  /* Buttons */
  .action-buttons {
    display: flex;
    gap: 12px;
    justify-content: center;
  }

  .back-btn {
    background: #2563eb !important;
    color: white !important;
    border-radius: 12px !important;
    padding: 10px 28px !important;
    font-weight: 600 !important;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  `]
})
export class OrderConfirmationComponent implements OnInit {
  private router = inject(Router);

  animateDone = signal(false);
  orderId = Math.floor(100000 + Math.random() * 900000);

  confetti = Array.from({ length: 30 }, () => {
    const colors = ['#1e3a8a', '#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'];
    return `
      left: ${Math.random() * 100}%;
      animation-duration: ${2 + Math.random() * 3}s;
      animation-delay: ${Math.random() * 2}s;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      opacity: ${0.4 + Math.random() * 0.6};
    `;
  });

  ngOnInit() {
    setTimeout(() => this.animateDone.set(true), 100);
  }

  goToMenu() {
    this.router.navigate(['/menu']);
  }
}