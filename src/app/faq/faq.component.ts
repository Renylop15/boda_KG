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
              question: '¿El transporte privado está cubierto por los novios?',
              answer:
                'Los novios Maria & Donal cubrirán únicamente el transporte grupal en vans en los horarios oficiales del evento. Si deseas un traslado privado o necesitas viajar en un horario diferente, puedes reservar directamente con Vancity en este portal por cuenta propia.'
            },
            {
              question: '¿Cuánto dura aproximadamente cada traslado?',
              answer:
                'El trayecto de Hotel Camino Real Polanco a Hacienda Vista Hermosa toma entre 1.5 y 2 horas según el tráfico de salida de la CDMX. Para el regreso del domingo hacia el AICM o Hotel Camino Real Polanco, calcula entre 2 y 2.5 horas; si vas al aeropuerto, recomendamos programar tu salida al menos 4.5 a 5 horas antes de vuelos internacionales (o 3.5 a 4 horas para vuelos nacionales).'
            },
            {
              question: '¿Qué unidades privadas están disponibles?',
              answer:
                'Contamos con unidades privadas para distintos tamaños de grupo: Sedan (hasta 3 pasajeros), SUV (hasta 5 pasajeros) y Small Van (hasta 11 pasajeros). Si necesitas asesoría para elegir la mejor opción para tu grupo, escríbenos por WhatsApp.'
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
              question: 'Is private transportation covered by the couple?',
              answer:
                'Maria & Donal are covering group van transportation on the official wedding schedule only. If you prefer a private transfer or need to travel at a different time, you may book directly with Vancity through this portal at your own expense.'
            },
            {
              question: 'How long are the transfers?',
              answer:
                'The drive from Hotel Camino Real Polanco to Hacienda Vista Hermosa takes approximately 1.5 to 2 hours depending on Mexico City traffic. For the Sunday return to AICM or Hotel Camino Real Polanco, please allow 2 to 2.5 hours; if heading to the airport, we recommend scheduling pickup at least 4.5 to 5 hours before international flights (or 3.5 to 4 hours for domestic flights).'
            },
            {
              question: 'What private vehicles are available?',
              answer:
                'We offer private units for different group sizes: Sedan (up to 3 passengers), SUV (up to 5 passengers), and Small Van (up to 11 passengers). If you need help choosing the right unit for your group, feel free to message us on WhatsApp.'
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
