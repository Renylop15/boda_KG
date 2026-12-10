import { Component, computed, input, signal } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FaqComponent {
  readonly lang = input<'en' | 'es'>('en');
  readonly openIndex = signal<number | null>(0);

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }

  readonly copy = computed(() =>
    this.lang() === 'es'
      ? {
          overline: 'INFORMACIÓN ÚTIL',
          title: 'PREGUNTAS FRECUENTES',
          items: [
            {
              question: '¿Cuánto dura aproximadamente cada traslado?',
              answer:
                'El trayecto de Hotel Camino Real Polanco a Hacienda Vista Hermosa toma entre 1.5 y 2 horas según el tráfico de salida de la CDMX. Para el regreso del domingo hacia el AICM, calcula entre 2 y 2.5 horas; recomendamos programar tu salida al menos 4.5 a 5 horas antes de vuelos internacionales (o 3.5 a 4 horas para vuelos nacionales).'
            },
            {
              question: '¿Qué equipaje incluye cada tipo de unidad?',
              answer:
                'Cada unidad privada cuenta con espacio asignado: Sedan (hasta 3 pasajeros y 2–3 maletas), SUV (hasta 4 pasajeros y 4 maletas) y Small Van (hasta 10 pasajeros y 8–10 maletas). Si viajas con equipaje voluminoso o maletas extra, te sugerimos elegir la unidad siguiente o escribirnos por WhatsApp.'
            },
            {
              question: '¿Puedo cambiar mi horario de recogida o solicitar cancelación?',
              answer:
                'Sí. Si cambia tu itinerario de vuelo, horario de salida o número de acompañantes, contáctanos por WhatsApp con tu número de reserva al menos 24 horas antes del servicio para ayudarte a coordinar el ajuste.'
            },
            {
              question: '¿Cómo funciona el pago y la confirmación?',
              answer:
                'Todas las reservas se procesan de forma segura con tarjeta vía Openpay BBVA (Visa, Mastercard y American Express). Al completar el pago recibirás un correo de confirmación y, previo al evento, Vancity te compartirá los datos de tu unidad y anfitrión.'
            }
          ] as FaqItem[]
        }
      : {
          overline: 'HELPFUL INFORMATION',
          title: 'FREQUENTLY ASKED QUESTIONS',
          items: [
            {
              question: 'How long are the transfers?',
              answer:
                'The drive from Hotel Camino Real Polanco to Hacienda Vista Hermosa takes approximately 1.5 to 2 hours depending on Mexico City traffic. For the Sunday return to AICM, please allow 2 to 2.5 hours; we recommend scheduling pickup at least 4.5 to 5 hours before international flights (or 3.5 to 4 hours for domestic flights).'
            },
            {
              question: 'How much luggage fits in each vehicle?',
              answer:
                'Each private vehicle has dedicated luggage capacity: Sedan (up to 3 passengers, 2–3 suitcases), SUV (up to 4 passengers, 4 suitcases), and Small Van (up to 10 passengers, 8–10 suitcases). If you are traveling with oversized luggage or extra bags, we recommend selecting the next vehicle size up or messaging us on WhatsApp.'
            },
            {
              question: 'Can I modify my pickup time or cancel my booking?',
              answer:
                'Yes. If your flight schedule, pickup time, or group size changes, please message us on WhatsApp with your booking reference at least 24 hours in advance so our Vancity team can assist with the adjustment.'
            },
            {
              question: 'How do payment and confirmation work?',
              answer:
                'All bookings are processed securely by card via Openpay BBVA (Visa, Mastercard, and American Express). Once your payment is confirmed, you will receive a confirmation email and Vancity will share your vehicle and host details prior to departure.'
            }
          ] as FaqItem[]
        }
  );
}
