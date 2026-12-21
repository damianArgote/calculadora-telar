import { ChangeDetectionStrategy, Component, input, model } from '@angular/core';

let nextId = 0;

/** Number field with large − / + buttons, usable by touch and keyboard. */
@Component({
  selector: 'app-stepper',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <label class="label" [for]="inputId">{{ label() }}</label>
    <div class="controls">
      <button type="button" (click)="set(value() - step())" [disabled]="value() <= min()"
        [attr.aria-label]="label() + ': menos'">−</button>
      <input [id]="inputId" type="number" inputmode="numeric" [min]="min()" [max]="max()" [step]="step()"
        [value]="value()" (change)="commit($event)" [attr.aria-describedby]="describedBy() || null" />
      <button type="button" (click)="set(value() + step())" [disabled]="value() >= max()"
        [attr.aria-label]="label() + ': más'">+</button>
      <span class="unit" aria-hidden="true">{{ unit() }}</span>
    </div>
  `,
  styleUrl: './stepper.css',
})
export class Stepper {
  readonly label = input.required<string>();
  readonly value = model.required<number>();
  readonly min = input(0);
  readonly max = input(Number.MAX_SAFE_INTEGER);
  readonly step = input(1);
  readonly unit = input('');
  readonly describedBy = input('');

  protected readonly inputId = `stepper-${nextId++}`;

  protected set(next: number): void {
    const clamped = Math.min(this.max(), Math.max(this.min(), Math.round(next)));
    this.value.set(clamped);
  }

  protected commit(event: Event): void {
    const field = event.target as HTMLInputElement;
    const parsed = Number.parseInt(field.value, 10);
    if (Number.isFinite(parsed)) {
      this.set(parsed);
    }
    // Always show the value actually in use (clamped, or the previous one if the text was not a number).
    field.value = String(this.value());
  }
}
