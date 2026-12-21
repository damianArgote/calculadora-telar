import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App (telar vivo)', () => {
  let fixture: ComponentFixture<App>;
  let el: HTMLElement;

  const text = (selector: string) => el.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const pressed = (selector: string) => el.querySelector(selector)?.getAttribute('aria-pressed');
  const stable = () => fixture.whenStable();

  async function setStepper(label: string, value: string) {
    const input = [...el.querySelectorAll<HTMLInputElement>('app-stepper input')].find(
      (i) => el.querySelector(`label[for="${i.id}"]`)?.textContent?.trim() === label,
    );
    if (!input) throw new Error(`No stepper labelled ${label}`);
    input.value = value;
    input.dispatchEvent(new Event('change'));
    await stable();
    return input;
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    fixture = TestBed.createComponent(App);
    el = fixture.nativeElement;
    await stable();
  });

  it('starts from the ruana corta, never from an empty screen', () => {
    expect((el.querySelector('#project') as HTMLSelectElement).value).toBe('ruana');
    expect(text('#strand-length')).toBe('3,60 m');
    expect(text('#strand-formula')).toBe('(120 + 20 + 40) × 2');
    expect(text('#strands')).toBe('122');
    expect(text('#teeth-per-side')).toBe('61 dientes a cada lado del centro');
  });

  it('marks the waste button that the calculation uses', async () => {
    expect(pressed('[data-waste="40"]')).toBe('true');
    expect(pressed('[data-waste="30"]')).toBe('false');

    (el.querySelector('[data-waste="30"]') as HTMLButtonElement).click();
    await stable();
    expect(pressed('[data-waste="30"]')).toBe('true');
    expect(pressed('[data-waste="40"]')).toBe('false');
    expect(text('#strand-length')).toBe('3,40 m');
    expect(text('#strand-formula')).toBe('(120 + 20 + 30) × 2');
  });

  it('loads the numbers of another project', async () => {
    const select = el.querySelector('#project') as HTMLSelectElement;
    select.value = 'bufanda';
    select.dispatchEvent(new Event('change'));
    await stable();
    expect(text('#strand-length')).toBe('4,50 m');
    expect(pressed('[data-waste="30"]')).toBe('true');
  });

  it("gives Susy's 112 strands when her comb count is loaded (112 teeth in 82 cm)", async () => {
    await setStepper('Dientes que contaste', '112');
    await setStepper('en un tramo de', '82');
    expect(text('#strands')).toBe('112');
    expect(text('#warper')).toContain('1,80 m');
  });

  it('resets the count when another comb is chosen', async () => {
    (el.querySelector('[data-comb="wood"]') as HTMLButtonElement).click();
    await stable();
    expect(pressed('[data-comb="wood"]')).toBe('true');
    expect(text('#strands')).toBe('60');
  });

  it('keeps the previous count when the typed text is not a number', async () => {
    const input = await setStepper('Dientes que contaste', 'abc');
    expect(input.value).toBe('30');
    expect(text('#strands')).toBe('122');
  });

  it('changes the width with the keyboard on the comb handle', async () => {
    const handle = el.querySelector('.h-width') as SVGGElement;
    handle.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await stable();
    expect(handle.getAttribute('aria-valuenow')).toBe('81');
    expect(text('.width-label')).toBe('81 cm (+1 por lado = 83)');
  });

  it('changes the length and fringe with the keyboard', async () => {
    const length = el.querySelector('.h-length') as SVGGElement;
    length.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    const fringe = el.querySelector('.h-fringe') as SVGGElement;
    fringe.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await stable();
    expect(text('#strand-formula')).toBe('(115 + 40 + 40) × 2');
  });

  it('gives every draggable handle a touch area of at least 44 units', () => {
    const handles = [...el.querySelectorAll('[role="slider"]')];
    expect(handles.length).toBe(4);
    for (const h of handles) {
      const hit = h.querySelector('circle.hit');
      expect(Number(hit?.getAttribute('r'))).toBeGreaterThanOrEqual(22);
    }
  });

  it('shows the skeins to buy with the leftover, from editable yarn data', async () => {
    // 122 strands × 3.60 m = 439 m; at 7000 m/kg = 63 g -> 1 skein of 100 g, 37 g left.
    expect(text('#skeins')).toBe('1 ovillo de 100 g 439 m ≈ 63 g de lana de 7.000 m/kg · te sobran ~37 g');
    await setStepper('Gramos por ovillo', '50');
    expect(text('#skeins')).toBe('2 ovillos de 50 g 439 m ≈ 63 g de lana de 7.000 m/kg · te sobran ~37 g');
  });
});
