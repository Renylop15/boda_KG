import {
  Component,
  DestroyRef,
  ElementRef,
  Inject,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { TimelineComponent } from '../timeline/timeline.component';
import { FleetComponent, VehicleType } from '../fleet/fleet.component';
import { FaqComponent } from '../faq/faq.component';
import { FooterComponent } from '../footer/footer.component';

interface LightboxPhoto {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, TimelineComponent, FleetComponent, FaqComponent, FooterComponent],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})
export class LandingComponent {
  // Configuración del evento (separación de eventos y enlace de regreso)
  readonly eventSlug = 'maria-donal-2027';
  readonly siteUrl = 'https://mydwedding.vancity.mx/';
  readonly bookingBaseUrl = 'https://lab.vancity.mx';
  // Fecha exacta de la boda en zona horaria de Ciudad de México (UTC-06:00)
  readonly weddingDateIso = '2027-01-09T12:00:00-06:00';
  // Mantener en false para ocultar Airport Transfer; cambiar a true en eventos futuros que lo incluyan
  showAirportTransfer = false;

  // Enlaces directos a Google Maps
  readonly venueMapsUrl = 'https://maps.app.goo.gl/jcrZrEotovvxwwAA8';
  readonly hotelMapsUrl = 'https://maps.app.goo.gl/1NWVfUu7miVt6NR49';

  // Idioma activo (ENG por defecto)
  readonly lang = signal<'en' | 'es'>('en');

  // Estado UI interactivo
  readonly isScrolled = signal(false);
  readonly scrollProgress = signal(0);
  readonly showStickyCta = signal(false);
  readonly lightboxPhoto = signal<LightboxPhoto | null>(null);
  readonly secPulse = signal(false);

  // Signals reactivas del countdown (compatibles con Angular 21 zoneless + SSR hydration)
  readonly days = signal(0);
  readonly hours = signal(0);
  readonly minutes = signal(0);
  readonly seconds = signal(0);

  readonly googleCalendarUrl = computed(() => {
    const title =
      this.lang() === 'es' ? 'Boda Maria & Donal' : "Maria & Donal's Wedding";
    const details =
      this.lang() === 'es'
        ? 'Celebración de boda en Hacienda Vista Hermosa, Cuernavaca. Transporte privado disponible vía Vancity.'
        : 'Wedding celebration at Hacienda Vista Hermosa, Cuernavaca. Private transportation available via Vancity.';
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      // 2027-01-09 12:00 CDMX (UTC-6) = 18:00Z
      dates: '20270109T180000Z/20270110T050000Z',
      location: 'Hacienda Vista Hermosa, Cuernavaca Morelos, Mexico',
      details
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  });

  readonly copy = computed(() =>
    this.lang() === 'es'
      ? {
          navBooking: 'Reserva',
          navSchedule: 'Itinerario',
          navVehicles: 'Unidades',
          navLocation: 'Ubicación',
          navFaq: 'FAQ',
          bookingOverline: 'MARIA & DONAL · 09 · 01 · 2027',
          bookingTitle: 'RESERVA DE TRANSPORTE',
          shuttleTitle: 'TRANSPORTE PRIVADO DE BODA',
          departuresLabel:
            'Salidas. Hotel Camino Real Polanco – Hacienda Vista Hermosa, Cuernavaca:',
          departuresDate: 'Viernes, 8 de enero de 2027',
          returnLabel:
            'Regreso. Hacienda Vista Hermosa, Cuernavaca – Aeropuerto Internacional de la Ciudad de México (AICM) o Hotel Camino Real Polanco:',
          returnDate: 'Domingo, 10 de enero de 2027',
          vehicleIntroPrefix: 'Servicio privado disponible en ',
          vehicleIntroHighlight: 'Sedan, SUV y Small Van',
          vehicleIntroSuffix: ' — elige tu unidad y horario de recogida.',
          noticeTitle: 'Aviso Importante',
          noticeBody:
            'Los novios Maria & Donal cubrirán únicamente el transporte grupal en vans en los horarios oficiales del evento. Si deseas un traslado privado o necesitas viajar en un horario diferente, puedes reservar directamente con Vancity en este portal por cuenta propia.',
          bookShuttleBtn: 'RESERVAR TRANSPORTE PRIVADO',
          airportTitle: 'TRASLADO AEROPUERTO',
          airportRoute: 'Aeropuerto – Hotel – Aeropuerto',
          airportDesc: 'Servicio de traslado personalizado de acuerdo con tu itinerario de vuelo.',
          bookAirportBtn: 'RESERVAR TRASLADO AEROPUERTO',
          paymentNote: 'PAGOS SEGUROS CON TARJETA VÍA OPENPAY BBVA',
          heroOverline: 'CELEBRA CON NOSOTROS',
          heroSubtitle: 'ACOMPÁÑANOS A CELEBRAR ESTE VIAJE DE AMOR Y FELICIDAD.',
          addGoogleCal: 'Google Calendar',
          addAppleCal: 'Apple / Outlook (.ics)',
          zoomHint: 'Ampliar foto',
          closeLightbox: 'Cerrar vista previa',
          countdownOverline: 'CUENTA REGRESIVA PARA',
          countdownTitle: 'NUESTRO GRAN DÍA',
          countdownTz: 'HORA DE CIUDAD DE MÉXICO · 12:00 HRS',
          daysLabel: 'DÍAS',
          hoursLabel: 'HORAS',
          minsLabel: 'MINS',
          secsLabel: 'SEGS',
          locationOverline: 'SEDE Y HOTEL ANFITRIÓN',
          locationTitle: 'UBICACIÓN',
          venueLine1: 'HACIENDA VISTA HERMOSA',
          venueLine2: 'CUERNAVACA MORELOS, MÉXICO',
          hotelLine1: 'HOTEL CAMINO REAL POLANCO',
          hotelLine2: 'CIUDAD DE MÉXICO',
          mapsCta: 'VER EN GOOGLE MAPS',
          stickyTitle: 'Transporte Privado · 8–10 Ene',
          stickyBtn: 'RESERVAR'
        }
      : {
          navBooking: 'Booking',
          navSchedule: 'Schedule',
          navVehicles: 'Vehicles',
          navLocation: 'Location',
          navFaq: 'FAQ',
          bookingOverline: 'MARIA & DONAL · 09 · 01 · 2027',
          bookingTitle: 'TRANSPORTATION BOOKING',
          shuttleTitle: 'PRIVATE WEDDING SHUTTLE',
          departuresLabel:
            'Departures. Hotel Camino Real Polanco – Hacienda Vista Hermosa, Cuernavaca:',
          departuresDate: 'Friday, January 8, 2027',
          returnLabel:
            'Return. Hacienda Vista Hermosa, Cuernavaca – Mexico City International Airport (AICM) or Hotel Camino Real Polanco:',
          returnDate: 'Sunday, January 10, 2027',
          vehicleIntroPrefix: 'Private service available in ',
          vehicleIntroHighlight: 'Sedan, SUV & Small Van',
          vehicleIntroSuffix: ' — choose your vehicle and pickup time.',
          noticeTitle: 'Important Notice',
          noticeBody:
            'Maria & Donal are covering group van transportation on the official wedding schedule only. If you prefer a private transfer or need to travel at a different time, you may book directly with Vancity through this portal at your own expense.',
          bookShuttleBtn: 'BOOK PRIVATE SHUTTLE',
          airportTitle: 'AIRPORT TRANSFER',
          airportRoute: 'Airport - Hotel - Airport',
          airportDesc: 'Personalized transfer service based on your flight itinerary.',
          bookAirportBtn: 'BOOK AIRPORT TRANSFER',
          paymentNote: 'SECURE CARD PAYMENTS VIA OPENPAY BBVA',
          heroOverline: 'CELEBRATE WITH US',
          heroSubtitle: 'JOIN US AS WE EMBARK ON A JOURNEY OF LOVE AND HAPPINESS.',
          addGoogleCal: 'Google Calendar',
          addAppleCal: 'Apple / Outlook (.ics)',
          zoomHint: 'View larger photo',
          closeLightbox: 'Close preview',
          countdownOverline: 'COUNTDOWN TO',
          countdownTitle: 'OUR SPECIAL DAY',
          countdownTz: 'MEXICO CITY TIME · 12:00 PM',
          daysLabel: 'DAYS',
          hoursLabel: 'HOURS',
          minsLabel: 'MINS',
          secsLabel: 'SECS',
          locationOverline: 'VENUE & HOST HOTEL',
          locationTitle: 'LOCATION',
          venueLine1: 'HACIENDA VISTA HERMOSA',
          venueLine2: 'CUERNAVACA MORELOS, MEXICO',
          hotelLine1: 'HOTEL CAMINO REAL POLANCO',
          hotelLine2: 'MEXICO CITY',
          mapsCta: 'VIEW ON GOOGLE MAPS',
          stickyTitle: 'Private Shuttle · Jan 8–10',
          stickyBtn: 'BOOK NOW'
        }
  );

  private readonly targetTimestamp = new Date(this.weddingDateIso).getTime();
  private readonly destroyRef = inject(DestroyRef);
  private readonly hostRef: ElementRef<HTMLElement> = inject(ElementRef);

  constructor(@Inject(PLATFORM_ID) private readonly platformId: Object) {
    // Cálculo inicial para SSR / primer render (sin iniciar timers antes de hidratar)
    this.actualizarReloj();

    // Efectos solo en navegador después de hidratar
    afterNextRender(() => {
      const savedLang = localStorage.getItem('vancity_wedding_lang');
      if (savedLang === 'es' || savedLang === 'en') {
        this.lang.set(savedLang);
      }

      // 1. Reloj en vivo sincronizado al segundo exacto
      this.actualizarReloj();
      let intervalId: ReturnType<typeof setInterval> | null = null;
      let pulseTimeoutId: ReturnType<typeof setTimeout> | null = null;

      const tick = () => {
        const finished = this.actualizarReloj();
        this.secPulse.set(true);
        if (pulseTimeoutId !== null) clearTimeout(pulseTimeoutId);
        pulseTimeoutId = setTimeout(() => this.secPulse.set(false), 260);
        if (finished && intervalId !== null) {
          clearInterval(intervalId);
          intervalId = null;
        }
      };

      const msUntilNextSecond = 1000 - (Date.now() % 1000);
      const alignTimeoutId = setTimeout(() => {
        tick();
        if (this.targetTimestamp > Date.now()) {
          intervalId = setInterval(tick, 1000);
        }
      }, msUntilNextSecond);

      const onVisibilityChange = () => {
        if (!document.hidden) {
          this.actualizarReloj();
        }
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      // 2. Scroll Reveal seguro (solo anima elementos bajo el viewport + respaldo en scroll)
      let revealObserver: IntersectionObserver | null = null;
      const prefersReducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const pendingReveal = new Set<HTMLElement>();

      const revealElement = (el: HTMLElement) => {
        el.classList.remove('reveal-pending');
        pendingReveal.delete(el);
        revealObserver?.unobserve(el);
      };

      const revealPendingInView = () => {
        if (pendingReveal.size === 0) return;
        const triggerY = window.innerHeight + 80;
        for (const el of pendingReveal) {
          if (el.getBoundingClientRect().top <= triggerY) {
            revealElement(el);
          }
        }
      };

      if (!prefersReducedMotion && typeof IntersectionObserver !== 'undefined') {
        const revealElements = Array.from(
          this.hostRef.nativeElement.querySelectorAll<HTMLElement>('.reveal')
        );
        const foldY = window.innerHeight + 20;

        revealObserver = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                revealElement(entry.target as HTMLElement);
              }
            }
          },
          { threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
        );

        for (const el of revealElements) {
          if (el.getBoundingClientRect().top > foldY) {
            el.classList.add('reveal-pending');
            pendingReveal.add(el);
            revealObserver.observe(el);
          }
        }
      }

      // 3. Scroll progress, navbar glass, Sticky Mobile CTA y respaldo de reveal
      const updateScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        this.isScrolled.set(scrollTop > 18);
        this.scrollProgress.set(maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0);

        const bookingEl = this.hostRef.nativeElement.querySelector('#booking');
        if (bookingEl) {
          const rect = bookingEl.getBoundingClientRect();
          this.showStickyCta.set(rect.bottom < 80);
        }

        revealPendingInView();
      };
      updateScroll();
      window.addEventListener('scroll', updateScroll, { passive: true });
      window.addEventListener('resize', updateScroll, { passive: true });

      // 4. Cierre de Lightbox con Escape
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && this.lightboxPhoto()) {
          this.closeLightbox();
        }
      };
      window.addEventListener('keydown', onKeyDown);

      this.destroyRef.onDestroy(() => {
        clearTimeout(alignTimeoutId);
        if (intervalId !== null) clearInterval(intervalId);
        if (pulseTimeoutId !== null) clearTimeout(pulseTimeoutId);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        window.removeEventListener('scroll', updateScroll);
        window.removeEventListener('resize', updateScroll);
        window.removeEventListener('keydown', onKeyDown);
        revealObserver?.disconnect();
      });
    });
  }

  setLang(value: 'en' | 'es'): void {
    this.lang.set(value);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('vancity_wedding_lang', value);
    }
  }

  openLightbox(src: string, alt: string): void {
    this.lightboxPhoto.set({ src, alt });
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';
    }
  }

  closeLightbox(): void {
    this.lightboxPhoto.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
    }
  }

  downloadIcs(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const summary =
      this.lang() === 'es' ? 'Boda Maria & Donal' : "Maria & Donal's Wedding";
    const description =
      this.lang() === 'es'
        ? 'Celebración de boda en Hacienda Vista Hermosa, Cuernavaca. Transporte privado vía Vancity.'
        : 'Wedding celebration at Hacienda Vista Hermosa, Cuernavaca. Private transportation via Vancity.';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Vancity MX//Maria & Donal Wedding//EN',
      'BEGIN:VEVENT',
      'UID:maria-donal-2027@vancity.mx',
      'DTSTART:20270109T180000Z',
      'DTEND:20270110T050000Z',
      `SUMMARY:${summary}`,
      'LOCATION:Hacienda Vista Hermosa, Cuernavaca Morelos, Mexico',
      `DESCRIPTION:${description}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Maria-Donal-Wedding-2027.ics';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private actualizarReloj(): boolean {
    const distance = this.targetTimestamp - Date.now();

    if (distance <= 0) {
      this.days.set(0);
      this.hours.set(0);
      this.minutes.set(0);
      this.seconds.set(0);
      return true;
    }

    this.days.set(Math.floor(distance / (1000 * 60 * 60 * 24)));
    this.hours.set(Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
    this.minutes.set(Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)));
    this.seconds.set(Math.floor((distance % (1000 * 60)) / 1000));
    return false;
  }

  private buildBookingUrl(path: string, vehicle?: VehicleType): string {
    const url = new URL(path, this.bookingBaseUrl);
    url.searchParams.set('evento', this.eventSlug);
    url.searchParams.set('lang', this.lang());
    if (vehicle) {
      url.searchParams.set('vehiculo', vehicle);
    }
    url.searchParams.set('returnUrl', this.siteUrl);
    return url.toString();
  }

  goToWeddingBooking(vehicle?: VehicleType): void {
    if (isPlatformBrowser(this.platformId)) {
      window.location.href = this.buildBookingUrl('/reserva-boda', vehicle);
    }
  }

  goToAirportBooking(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.location.href = this.buildBookingUrl('/reserva');
    }
  }
}
