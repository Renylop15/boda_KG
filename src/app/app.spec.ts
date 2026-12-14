import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { LandingComponent } from './landing/landing.component';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});

describe('LandingComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingComponent]
    }).compileComponents();
  });

  it('should render Maria & Donal wedding details, timeline, fleet, calendar, and hide airport transfer by default', () => {
    const fixture = TestBed.createComponent(LandingComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1.title')?.textContent?.trim()).toBe('MARIA & DONAL');
    expect(compiled.querySelector('h2.date')?.textContent?.trim()).toBe('09 · 01 · 2027');
    expect(compiled.textContent).toContain('PRIVATE WEDDING SHUTTLE');
    expect(compiled.textContent).not.toContain('AIRPORT TRANSFER');
    expect(compiled.querySelectorAll('.timeline-step').length).toBe(3);
    expect(compiled.querySelectorAll('.fleet-card').length).toBe(3);
    expect(compiled.querySelector('.popular-badge')).toBeNull();
    expect(compiled.querySelectorAll('.cal-btn').length).toBe(2);
    expect(compiled.querySelectorAll('.loc-link').length).toBe(2);
    expect(compiled.querySelector('.booking-notice')?.textContent).toContain('Important Notice');
    expect(compiled.querySelectorAll('.faq-item').length).toBe(5);
  });

  it('should open and close the photo lightbox', () => {
    const fixture = TestBed.createComponent(LandingComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;

    component.openLightbox('/images/hero-centro.jpg', 'Maria & Donal');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.lightbox-backdrop')).toBeTruthy();

    component.closeLightbox();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.lightbox-backdrop')).toBeNull();
  });

  it('should switch visible copy between ENG and ESP', () => {
    const fixture = TestBed.createComponent(LandingComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;

    component.setLang('es');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('TRANSPORTE PRIVADO DE BODA');
    expect(compiled.textContent).toContain('Aviso Importante');
    expect(compiled.textContent).toContain('LOGÍSTICA DE TRASLADOS');
    expect(compiled.textContent).toContain('PREGUNTAS FRECUENTES');
    expect(compiled.textContent).toContain('VER EN GOOGLE MAPS');
  });
});
