import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

/** Drawing area in SVG units. */
const VIEW_W = 360;
const LOOM_X = 14;
const LOOM_W = 332;
const TOP_ROLLER_Y = 24;
const COMB_Y = 78;
const WOVEN_TOP = 150;
const WOVEN_MIN_H = 30;
const WOVEN_MAX_H = 180;
const FRINGE_PX_PER_CM = 1.6;

export const WIDTH_MIN_CM = 10;
export const LENGTH_MIN_CM = 20;
export const LENGTH_MAX_CM = 250;
export const FRINGE_MAX_CM = 40;

type Dragged = 'left' | 'right' | 'length' | 'fringe';

interface DragState {
  readonly what: Dragged;
  readonly pointerId: number;
  readonly startX: number;
  readonly startY: number;
  readonly startValue: number;
  readonly unitsPerPx: number;
}

/**
 * The loom drawn in SVG. Width, length and fringe are changed by dragging its handles
 * or with the keyboard (arrows, Page Up/Down, Home/End). It only draws: every number comes from inputs.
 */
@Component({
  selector: 'app-loom',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './loom.html',
  styleUrl: './loom.css',
})
export class Loom {
  readonly loomWidthCm = input.required<number>();
  readonly realWidthCm = input.required<number>();
  readonly strands = input.required<number>();
  readonly combTeeth = input.required<number>();
  readonly combSpanCm = input.required<number>();
  readonly widthCm = model.required<number>();
  readonly lengthCm = model.required<number>();
  readonly fringeCm = model.required<number>();

  protected readonly viewW = VIEW_W;
  protected readonly loomX = LOOM_X;
  protected readonly loomW = LOOM_W;
  protected readonly topY = TOP_ROLLER_Y;
  protected readonly combY = COMB_Y;
  protected readonly wovenTop = WOVEN_TOP;
  protected readonly centerX = LOOM_X + LOOM_W / 2;
  protected readonly widthMax = computed(() => this.loomWidthCm() - 2);
  protected readonly lengthMin = LENGTH_MIN_CM;
  protected readonly lengthMax = LENGTH_MAX_CM;
  protected readonly fringeMax = FRINGE_MAX_CM;
  protected readonly widthMin = WIDTH_MIN_CM;

  private readonly pxPerCm = computed(() => LOOM_W / this.loomWidthCm());
  private readonly lengthPxPerCm = (WOVEN_MAX_H - WOVEN_MIN_H) / (LENGTH_MAX_CM - LENGTH_MIN_CM);

  protected readonly left = computed(() => this.centerX - (this.realWidthCm() * this.pxPerCm()) / 2);
  protected readonly right = computed(() => this.centerX + (this.realWidthCm() * this.pxPerCm()) / 2);
  protected readonly wovenBottom = computed(
    () => WOVEN_TOP + WOVEN_MIN_H + (this.lengthCm() - LENGTH_MIN_CM) * this.lengthPxPerCm,
  );
  protected readonly fringeBottom = computed(() => this.wovenBottom() + 6 + this.fringeCm() * FRINGE_PX_PER_CM);
  protected readonly frontRollerY = TOP_ROLLER_Y + WOVEN_TOP + WOVEN_MAX_H + 6 + FRINGE_MAX_CM * FRINGE_PX_PER_CM;
  protected readonly viewH = computed(() => this.frontRollerY + 40);

  /** One x position per strand; every tenth one is marked, like Susy's comb marks. */
  protected readonly strandLines = computed(() => {
    const n = this.strands();
    const l = this.left();
    const step = n > 1 ? (this.right() - l) / (n - 1) : 0;
    return Array.from({ length: n }, (_, i) => ({ x: l + i * step, mark: i % 10 === 0 }));
  });

  protected readonly weftLines = computed(() => {
    const ys: number[] = [];
    for (let y = WOVEN_TOP + 4; y < this.wovenBottom(); y += 6) ys.push(y);
    return ys;
  });

  protected readonly combTicks = computed(() => {
    const teeth = Math.round((this.loomWidthCm() * this.combTeeth()) / this.combSpanCm());
    const every = Math.max(1, Math.round(teeth / 90));
    const step = LOOM_W / Math.max(teeth, 1);
    const xs: number[] = [];
    for (let i = 0; i <= teeth; i += every) xs.push(LOOM_X + i * step);
    return xs;
  });

  private drag: DragState | null = null;

  protected startDrag(event: PointerEvent, what: Dragged): void {
    const handle = event.currentTarget as SVGGElement;
    const svg = handle.ownerSVGElement;
    if (!svg) return;
    event.preventDefault();
    handle.focus();
    try {
      // Keep receiving moves when the finger leaves the small handle.
      handle.setPointerCapture(event.pointerId);
    } catch {
      // Synthetic or already released pointers cannot be captured; dragging still works over the handle.
    }
    const svgUnitsPerPx = VIEW_W / svg.getBoundingClientRect().width;
    const unitsPerPx =
      what === 'left' || what === 'right'
        ? (svgUnitsPerPx * 2) / this.pxPerCm()
        : what === 'length'
          ? svgUnitsPerPx / this.lengthPxPerCm
          : svgUnitsPerPx / FRINGE_PX_PER_CM;
    const startValue = what === 'length' ? this.lengthCm() : what === 'fringe' ? this.fringeCm() : this.widthCm();
    this.drag = { what, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, startValue, unitsPerPx };
  }

  protected moveDrag(event: PointerEvent): void {
    const d = this.drag;
    if (!d || d.pointerId !== event.pointerId) return;
    if (d.what === 'left' || d.what === 'right') {
      const dx = (event.clientX - d.startX) * (d.what === 'left' ? -1 : 1);
      this.setWidth(d.startValue + dx * d.unitsPerPx);
    } else {
      const value = d.startValue + (event.clientY - d.startY) * d.unitsPerPx;
      if (d.what === 'length') this.setLength(value);
      else this.setFringe(value);
    }
  }

  protected endDrag(event: PointerEvent): void {
    if (this.drag?.pointerId === event.pointerId) this.drag = null;
  }

  protected onKey(event: KeyboardEvent, what: 'width' | 'length' | 'fringe'): void {
    const small = what === 'length' ? 5 : 1;
    const deltas: Record<string, number> = {
      ArrowRight: small,
      ArrowUp: small,
      ArrowLeft: -small,
      ArrowDown: -small,
      PageUp: 10,
      PageDown: -10,
    };
    const current = what === 'width' ? this.widthCm() : what === 'length' ? this.lengthCm() : this.fringeCm();
    let next: number;
    if (event.key in deltas) next = current + deltas[event.key];
    else if (event.key === 'Home') next = Number.NEGATIVE_INFINITY;
    else if (event.key === 'End') next = Number.POSITIVE_INFINITY;
    else return;
    event.preventDefault();
    if (what === 'width') this.setWidth(next);
    else if (what === 'length') this.setLength(next);
    else this.setFringe(next);
  }

  private setWidth(v: number): void {
    this.widthCm.set(clamp(v, WIDTH_MIN_CM, this.widthMax()));
  }
  private setLength(v: number): void {
    this.lengthCm.set(clamp(v, LENGTH_MIN_CM, LENGTH_MAX_CM));
  }
  private setFringe(v: number): void {
    this.fringeCm.set(clamp(v, 0, FRINGE_MAX_CM));
  }
}

function clamp(v: number, min: number, max: number): number {
  return Math.round(Math.min(max, Math.max(min, v)));
}
