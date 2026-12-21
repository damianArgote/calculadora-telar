import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { COMB_PRESETS, WASTE_CM, calculateWarp, warpingRounds, yarnNeeded } from './engine/warp';
import { Loom } from './loom/loom';
import { PROJECT_PRESETS, ProjectPreset } from './presets';
import { Stepper } from './stepper/stepper';

type CombKind = keyof typeof COMB_PRESETS;

/** Loom drawn on screen: "telar de 150 cm" in the design. */
const LOOM_WIDTH_CM = 150;
/** SUSYTIP example: warping with 4 skeins together. */
const SKEINS_TOGETHER = 4;

const metres = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const integer = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });

@Component({
  selector: 'app-root',
  imports: [Loom, Stepper],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly projects = PROJECT_PRESETS;
  protected readonly loomWidthCm = LOOM_WIDTH_CM;
  protected readonly combs: readonly { kind: CombKind; name: string; hint: string }[] = [
    { kind: 'wood', name: 'Madera', hint: 'gruesas · de 15' },
    { kind: 'standard', name: 'Estándar', hint: 'medianas · de 30' },
    { kind: 'fine', name: 'Fino', hint: 'finas · de 50' },
  ];
  protected readonly wasteOptions = [WASTE_CM.standard, WASTE_CM.large];

  protected readonly projectId = signal('ruana');
  protected readonly widthCm = signal(0);
  protected readonly lengthCm = signal(0);
  protected readonly fringeCm = signal(0);
  protected readonly wasteCm = signal<number>(WASTE_CM.standard);

  protected readonly combKind = signal<CombKind>('standard');
  protected readonly combTeeth = signal<number>(COMB_PRESETS.standard.teeth);
  protected readonly combSpanCm = signal<number>(COMB_PRESETS.standard.spanCm);

  protected readonly skeinGrams = signal(100);
  protected readonly metersPerKg = signal(7000);

  protected readonly warp = computed(() =>
    calculateWarp({
      widthCm: this.widthCm(),
      lengthCm: this.lengthCm(),
      fringeCm: this.fringeCm(),
      wasteCm: this.wasteCm(),
      comb: { teeth: this.combTeeth(), spanCm: this.combSpanCm() },
    }),
  );
  protected readonly yarn = computed(() =>
    yarnNeeded(this.warp().totalLengthCm / 100, { metersPerKg: this.metersPerKg(), skeinGrams: this.skeinGrams() }),
  );
  protected readonly rounds = computed(() => warpingRounds(this.warp().strands, SKEINS_TOGETHER));
  protected readonly skeinsTogether = SKEINS_TOGETHER;
  protected readonly skeinIcons = computed(() => Array.from({ length: Math.min(this.yarn().skeins, 6) }));

  constructor() {
    this.loadProject(PROJECT_PRESETS.find((p) => p.id === this.projectId())!);
  }

  protected metres(cm: number): string {
    return `${metres.format(cm / 100)} m`;
  }

  protected thousands(n: number): string {
    return integer.format(n);
  }

  protected round(n: number): number {
    return Math.round(n);
  }

  protected chooseProject(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    const project = PROJECT_PRESETS.find((p) => p.id === id);
    if (project) this.loadProject(project);
  }

  protected chooseComb(kind: CombKind): void {
    this.combKind.set(kind);
    this.combTeeth.set(COMB_PRESETS[kind].teeth);
    this.combSpanCm.set(COMB_PRESETS[kind].spanCm);
  }

  private loadProject(p: ProjectPreset): void {
    this.projectId.set(p.id);
    this.widthCm.set(p.widthCm);
    this.lengthCm.set(p.lengthCm);
    this.fringeCm.set(p.fringeCm);
    this.wasteCm.set(p.wasteCm);
  }
}
