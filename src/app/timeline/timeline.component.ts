import { Component, computed, input } from '@angular/core';

interface TimelineStep {
  day: string;
  date: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.css'
})
export class TimelineComponent {
  readonly lang = input<'en' | 'es'>('en');

  readonly copy = computed(() =>
    this.lang() === 'es'
      ? {
          overline: 'ITINERARIO DEL FIN DE SEMANA',
          title: 'LOGÍSTICA DE TRASLADOS',
          steps: [
            {
              day: 'VIERNES',
              date: '8 ENE 2027',
              title: 'Salida a Cuernavaca',
              detail: 'Hotel Camino Real Polanco → Hacienda Vista Hermosa. Elige tu unidad y horario de recogida.'
            },
            {
              day: 'SÁBADO',
              date: '9 ENE 2027',
              title: 'Boda Maria & Donal',
              detail: '12:00 hrs · Hacienda Vista Hermosa, Cuernavaca Morelos.',
              highlight: true
            },
            {
              day: 'DOMINGO',
              date: '10 ENE 2027',
              title: 'Regreso a CDMX / Aeropuerto',
              detail: 'Hacienda Vista Hermosa → AICM o Hotel Camino Real Polanco.'
            }
          ] as TimelineStep[]
        }
      : {
          overline: 'WEEKEND ITINERARY',
          title: 'TRAVEL SCHEDULE',
          steps: [
            {
              day: 'FRIDAY',
              date: 'JAN 8, 2027',
              title: 'Departure to Cuernavaca',
              detail: 'Hotel Camino Real Polanco → Hacienda Vista Hermosa. Choose your preferred vehicle and pickup time.'
            },
            {
              day: 'SATURDAY',
              date: 'JAN 9, 2027',
              title: 'Maria & Donal Wedding Day',
              detail: '12:00 PM · Hacienda Vista Hermosa, Cuernavaca Morelos.',
              highlight: true
            },
            {
              day: 'SUNDAY',
              date: 'JAN 10, 2027',
              title: 'Return to CDMX / Airport',
              detail: 'Hacienda Vista Hermosa → Mexico City International Airport (AICM) or Hotel Camino Real Polanco.'
            }
          ] as TimelineStep[]
        }
  );
}
