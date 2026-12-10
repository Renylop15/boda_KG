import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly lang = input<'en' | 'es'>('en');
  readonly stickyBarActive = input<boolean>(false);

  // WhatsApp de atención Vancity (sin "+" ni espacios)
  readonly whatsappNumber = '524422336191';
  readonly supportEmail = 'admin@vancity.mx';
  readonly supportPhoneDisplay = '+52 442 128 7124';
  readonly supportPhoneHref = 'tel:+524421287124';

  readonly whatsappUrl = computed(() => {
    const message =
      this.lang() === 'es'
        ? 'Hola Vancity, necesito asistencia con el transporte privado para la boda de Maria & Donal (9 de enero de 2027).'
        : "Hello Vancity, I need assistance with private transportation for Maria & Donal's wedding (January 9, 2027).";
    return `https://api.whatsapp.com/send?phone=${this.whatsappNumber}&text=${encodeURIComponent(message)}`;
  });

  readonly copy = computed(() =>
    this.lang() === 'es'
      ? {
          partnerTag: 'TRANSPORTE OFICIAL DEL EVENTO · MARIA & DONAL',
          payments: 'Pagos seguros procesados por Openpay BBVA (Visa, Mastercard, Amex).',
          locationsTitle: 'COBERTURA',
          hoursTitle: 'HORARIO DE ATENCIÓN (CDMX)',
          hoursLine1: 'Lunes a jueves: 08:00 a 17:00 hrs.',
          hoursLine2: 'Viernes: 08:00 a 15:00 hrs.',
          contactTitle: 'SOPORTE Y RESERVAS',
          whatsappCta: 'Escribir por WhatsApp',
          whatsappFloatLabel: '¿Necesitas ayuda?',
          whatsappAria: 'Contactar a Vancity por WhatsApp',
          rights: '© 2027 VANCITY MX. Todos los derechos reservados.'
        }
      : {
          partnerTag: 'OFFICIAL EVENT TRANSPORTATION · MARIA & DONAL',
          payments: 'Secure card payments processed by Openpay BBVA (Visa, Mastercard, Amex).',
          locationsTitle: 'SERVICE AREAS',
          hoursTitle: 'OFFICE HOURS (MEXICO CITY)',
          hoursLine1: 'Monday to Thursday: 08:00 – 17:00 hrs.',
          hoursLine2: 'Friday: 08:00 – 15:00 hrs.',
          contactTitle: 'SUPPORT & BOOKINGS',
          whatsappCta: 'Chat on WhatsApp',
          whatsappFloatLabel: 'Need help?',
          whatsappAria: 'Contact Vancity on WhatsApp',
          rights: '© 2027 VANCITY MX. All rights reserved.'
        }
  );
}
